from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from datetime import datetime
import os

# --- 1. INVOICE GENERATOR ---
def generate_pdf_invoice(deal_id, client_name, amount, date):
    if not os.path.exists("invoices"):
        os.makedirs("invoices")
    file_path = f"invoices/Invoice-{deal_id}.pdf"
    c = canvas.Canvas(file_path, pagesize=letter)
    width, height = letter

    # Header
    c.setFont("Helvetica-Bold", 24)
    c.drawString(50, height - 50, "VaultEstate Invoice")
    c.setFont("Helvetica", 12)
    c.drawString(50, height - 80, "Luxury Real Estate Solutions")
    c.line(50, height - 110, 550, height - 110)

    # Details
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, height - 150, f"Invoice #: INV-{deal_id}")
    c.drawString(400, height - 150, f"Date: {date}")
    c.setFont("Helvetica", 12)
    c.drawString(50, height - 180, f"Bill To: {client_name}")
    
    # Table
    y = height - 230
    c.setFillColorRGB(0.9, 0.9, 0.9)
    c.rect(50, y-5, 500, 20, fill=1, stroke=0)
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(60, y, "Description")
    c.drawString(450, y, "Amount")
    
    y -= 30
    c.setFont("Helvetica", 12)
    c.drawString(60, y, "Real Estate Consultation & Brokerage Services")
    c.drawString(450, y, f"INR {amount:,.2f}")
    c.line(50, y - 15, 550, y - 15)
    
    y -= 50
    c.setFont("Helvetica-Bold", 14)
    c.drawString(350, y, "Total Amount:")
    c.drawString(450, y, f"INR {amount:,.2f}")
    
    c.save()
    return file_path


# --- 2. PROFESSIONAL EXECUTIVE REPORT ---
def generate_dashboard_report(stats, user_info, properties):
    if not os.path.exists("reports"):
        os.makedirs("reports")
    
    file_path = "reports/Executive_Report.pdf"
    c = canvas.Canvas(file_path, pagesize=letter)
    width, height = letter
    
    # --- HEADER ---
    c.setFillColorRGB(0.1, 0.1, 0.1) # Dark Gray
    c.rect(0, height - 100, width, 100, fill=1, stroke=0)
    
    c.setFillColorRGB(1, 1, 1) # White Text
    c.setFont("Helvetica-Bold", 28)
    c.drawString(50, height - 50, "VaultEstate")
    
    c.setFont("Helvetica", 14)
    c.drawString(50, height - 75, "Executive Performance Report")
    
    c.setFont("Helvetica", 10)
    c.drawRightString(width - 50, height - 50, f"Generated: {datetime.now().strftime('%Y-%m-%d %H:%M')}")
    c.drawRightString(width - 50, height - 65, "Confidential Document")

    # --- SECTION 1: PREPARED FOR ---
    c.setFillColorRGB(0, 0, 0) # Black Text
    y = height - 140
    c.setFont("Helvetica-Bold", 12)
    c.drawString(50, y, "PREPARED FOR:")
    
    c.setFont("Helvetica", 12)
    y -= 20
    c.drawString(50, y, f"Name: {user_info['name']}")
    c.drawString(300, y, f"Email: {user_info['email']}")
    y -= 15
    c.drawString(50, y, f"Role: {user_info['role']}")
    c.drawString(300, y, f"Phone: {user_info['phone']}")

    c.line(50, y - 15, 550, y - 15)

    # --- SECTION 2: FINANCIAL OVERVIEW (GRID) ---
    y -= 50
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y, "Financial & Pipeline Overview")
    
    # Grid Setup
    y_boxes = y - 70
    box_width = 115
    box_height = 60
    gap = 15
    
    # Helper to draw box
    def draw_stat_box(x, title, value):
        c.setStrokeColorRGB(0.8, 0.8, 0.8)
        c.rect(x, y_boxes, box_width, box_height, stroke=1, fill=0)
        
        c.setFillColorRGB(0.4, 0.4, 0.4) # Gray Label
        c.setFont("Helvetica", 9)
        c.drawCentredString(x + box_width/2, y_boxes + 40, title)
        
        c.setFillColorRGB(0, 0, 0) # Black Value
        c.setFont("Helvetica-Bold", 12)
        c.drawCentredString(x + box_width/2, y_boxes + 20, value)

    draw_stat_box(50, "Total Revenue", f"INR {stats['total_revenue']:,.0f}")
    draw_stat_box(50 + box_width + gap, "Active Leads", str(stats['active_leads']))
    draw_stat_box(50 + (box_width + gap)*2, "Pipeline Value", f"INR {stats['pipeline_value']:,.0f}")
    draw_stat_box(50 + (box_width + gap)*3, "Conversion Rate", f"{stats['conversion_rate']}%")

    # --- SECTION 3: INVENTORY SNAPSHOT ---
    y = y_boxes - 50
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y, "Property Inventory Details")
    
    # Table Header
    y -= 20
    c.setFillColorRGB(0.9, 0.9, 0.9) # Light Gray Header
    c.rect(50, y-5, 500, 20, fill=1, stroke=0)
    
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(60, y, "Property Title")
    c.drawString(250, y, "Location")
    c.drawString(380, y, "Status")
    c.drawString(480, y, "Price (INR)")
    
    # Table Rows
    y -= 20
    c.setFont("Helvetica", 10)
    
    count = 0
    for prop in properties:
        if count > 15: break # Prevent page overflow for MVP
        
        c.drawString(60, y, prop.title[:30]) # Truncate long titles
        c.drawString(250, y, prop.location[:20])
        c.drawString(380, y, prop.status)
        c.drawString(480, y, f"{prop.price:,.0f}")
        
        c.setStrokeColorRGB(0.9, 0.9, 0.9)
        c.line(50, y - 5, 550, y - 5)
        y -= 20
        count += 1
        
    if count == 0:
        c.drawString(60, y, "No properties found in inventory.")

    # Footer
    c.setFont("Helvetica-Oblique", 8)
    c.setFillColorRGB(0.5, 0.5, 0.5)
    c.drawCentredString(width / 2, 30, "VaultEstate ERP System | Internal Report | Generated Successfully")

    c.save()
    return file_path