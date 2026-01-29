from fastapi import FastAPI, Depends, HTTPException, status, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from typing import List
import models, schemas, database, auth
import os
import time 

try:
    from invoice_gen import generate_pdf_invoice, generate_dashboard_report
    print("✅ PDF Generators Imported Successfully")
except ImportError:
    pass 

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="VaultEstate ERP", version="1.0.0")

origins = ["http://localhost:5173", "http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "VaultEstate System is Online 🚀"}

# --- AUTH ROUTES ---
@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = auth.get_password_hash(user.password)
    
    # UPDATED: Saves Phone Number now
    new_user = models.User(
        email=user.email, 
        full_name=user.full_name, 
        phone=user.phone, 
        hashed_password=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.get("/users/me", response_model=schemas.User)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

# NEW: Update User Profile Endpoint
@app.put("/users/me", response_model=schemas.User)
def update_user_me(user_update: schemas.UserBase, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    current_user.full_name = user_update.full_name
    current_user.phone = user_update.phone
    if user_update.email:
         current_user.email = user_update.email
    
    db.commit()
    db.refresh(current_user)
    return current_user

# --- CRM ROUTES ---
@app.post("/leads/", response_model=schemas.Lead)
def create_lead(lead: schemas.LeadCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    db_lead = models.Lead(**lead.dict(), owner_id=current_user.id)
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

@app.get("/leads/", response_model=List[schemas.Lead])
def read_leads(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.Lead).offset(skip).limit(limit).all()

@app.put("/leads/{lead_id}/stage", response_model=schemas.Lead)
def update_lead_stage(lead_id: int, new_stage: str, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    lead = db.query(models.Lead).filter(models.Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    lead.stage = new_stage
    
    if new_stage == "Closed Won":
        existing_deal = db.query(models.Deal).filter(models.Deal.lead_id == lead.id).first()
        if not existing_deal:
            new_deal = models.Deal(
                lead_id=lead.id,
                amount=lead.budget if lead.budget else 0,
                invoice_status="Generated",
                inventory_lock=True
            )
            db.add(new_deal)
    
    db.commit()
    db.refresh(lead)
    return lead

# --- INVENTORY ROUTES ---
@app.post("/properties/", response_model=schemas.Property)
def create_property(prop: schemas.PropertyCreate, db: Session = Depends(database.get_db)):
    db_prop = models.Property(**prop.dict())
    db.add(db_prop)
    db.commit()
    db.refresh(db_prop)
    return db_prop

@app.get("/properties/", response_model=List[schemas.Property])
def read_properties(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return db.query(models.Property).offset(skip).limit(limit).all()

@app.put("/properties/{property_id}", response_model=schemas.Property)
def update_property(property_id: int, prop_update: schemas.PropertyCreate, db: Session = Depends(database.get_db)):
    db_prop = db.query(models.Property).filter(models.Property.id == property_id).first()
    if not db_prop:
        raise HTTPException(status_code=404, detail="Property not found")
    
    for key, value in prop_update.dict().items():
        setattr(db_prop, key, value)
    
    db.commit()
    db.refresh(db_prop)
    return db_prop

@app.delete("/properties/{property_id}")
def delete_property(property_id: int, db: Session = Depends(database.get_db)):
    db_prop = db.query(models.Property).filter(models.Property.id == property_id).first()
    if not db_prop:
        raise HTTPException(status_code=404, detail="Property not found")
    
    db.delete(db_prop)
    db.commit()
    return {"message": "Property deleted successfully"}

# --- DASHBOARD ROUTES ---
@app.get("/dashboard/stats", response_model=schemas.DashboardStats)
def get_dashboard_stats(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    total_leads = db.query(models.Lead).count()
    active_leads = db.query(models.Lead).filter(models.Lead.stage != "Closed Won").count()
    deals = db.query(models.Deal).all()
    revenue = sum([d.amount for d in deals])
    
    conversion_rate = 0
    if total_leads > 0:
        won_leads = db.query(models.Lead).filter(models.Lead.stage == "Closed Won").count()
        conversion_rate = (won_leads / total_leads) * 100

    return {
        "total_revenue": revenue,
        "active_leads": active_leads,
        "conversion_rate": round(conversion_rate, 2),
        "pipeline_value": revenue * 1.5 
    }

# --- REPORT DOWNLOAD ENDPOINT ---
@app.get("/dashboard/report/download")
def download_dashboard_report(
    db: Session = Depends(database.get_db), 
    current_user: models.User = Depends(auth.get_current_user)
):
    total_leads = db.query(models.Lead).count()
    active_leads = db.query(models.Lead).filter(models.Lead.stage != "Closed Won").count()
    deals = db.query(models.Deal).all()
    revenue = sum([d.amount for d in deals])
    
    conversion_rate = 0
    if total_leads > 0:
        won_leads = db.query(models.Lead).filter(models.Lead.stage == "Closed Won").count()
        conversion_rate = (won_leads / total_leads) * 100

    stats = {
        "total_revenue": revenue,
        "active_leads": active_leads,
        "pipeline_value": revenue * 1.5,
        "conversion_rate": round(conversion_rate, 2)
    }

    user_info = {
        "name": current_user.full_name,
        "email": current_user.email,
        "role": "Authorized Administrator",
        "phone": current_user.phone if current_user.phone else "+91 00000 00000"
    }

    properties = db.query(models.Property).limit(15).all()

    try:
        pdf_path = generate_dashboard_report(stats, user_info, properties)
        return FileResponse(pdf_path, media_type='application/pdf', filename="VaultEstate_Executive_Report.pdf")
    except Exception as e:
        print(f"❌ REPORT GEN ERROR: {e}")
        raise HTTPException(status_code=500, detail=f"PDF Error: {str(e)}")

# --- INVOICE ROUTES ---
@app.get("/deals/{deal_id}/invoice")
def download_invoice(deal_id: int, db: Session = Depends(database.get_db)):
    deal = db.query(models.Deal).filter(models.Deal.lead_id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
    lead = db.query(models.Lead).filter(models.Lead.id == deal.lead_id).first()
    try:
        pdf_path = generate_pdf_invoice(deal.id, lead.name, deal.amount, deal.closed_date.strftime("%Y-%m-%d"))
        return FileResponse(pdf_path, media_type='application/pdf', filename=f"Invoice-{deal.id}.pdf")
    except NameError:
         raise HTTPException(status_code=500, detail="PDF Generator error")

# --- SIMULATED EMAIL ROUTE ---
@app.post("/deals/{deal_id}/email")
async def email_invoice(deal_id: int, background_tasks: BackgroundTasks, db: Session = Depends(database.get_db)):
    deal = db.query(models.Deal).filter(models.Deal.lead_id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
    lead = db.query(models.Lead).filter(models.Lead.id == deal.lead_id).first()

    try:
        pdf_path = generate_pdf_invoice(deal.id, lead.name, deal.amount, deal.closed_date.strftime("%Y-%m-%d"))
    except:
        raise HTTPException(status_code=500, detail="PDF Generator Failed.")

    def fake_send_email():
        time.sleep(1.5)
        print("---------------------------------------------------------")
        print(f"📧 [SIMULATION] Sending Email to: {lead.email}")
        print(f"📎 [SIMULATION] Attachment: {pdf_path}")
        print("✅ [SIMULATION] Email Sent Successfully!")
        print("---------------------------------------------------------")

    background_tasks.add_task(fake_send_email)
    return {"message": "Email simulation queued"}