from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    role = Column(String, default="sales")
    phone = Column(String, nullable=True) # <--- NEW FIELD
    is_active = Column(Boolean, default=True)

    leads = relationship("Lead", back_populates="owner")

class Lead(Base):
    __tablename__ = "leads"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    company = Column(String, nullable=True)
    email = Column(String, index=True)
    phone = Column(String)
    budget = Column(Float, nullable=True)
    status = Column(String, default="Hot")
    stage = Column(String, default="New Lead")
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    owner_id = Column(Integer, ForeignKey("users.id"))
    owner = relationship("User", back_populates="leads")
    deal = relationship("Deal", uselist=False, back_populates="lead")

class Deal(Base):
    __tablename__ = "deals"
    id = Column(Integer, primary_key=True, index=True)
    lead_id = Column(Integer, ForeignKey("leads.id"), unique=True)
    amount = Column(Float)
    invoice_status = Column(String, default="Generated")
    inventory_lock = Column(Boolean, default=True)
    closed_date = Column(DateTime(timezone=True), server_default=func.now())
    
    lead = relationship("Lead", back_populates="deal")

class Property(Base):
    __tablename__ = "properties"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True) 
    location = Column(String)
    price = Column(Float)
    status = Column(String, default="Available") 
    type = Column(String) 
    image_url = Column(String, nullable=True) 
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())