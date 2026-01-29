from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# CHANGED: 'EmailStr' removed. Now accepts ANY string.
class UserBase(BaseModel):
    email: str 
    full_name: Optional[str] = None
    phone: Optional[str] = None 

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    role: str
    class Config:
        from_attributes = True

class Deal(BaseModel):
    id: int
    amount: float
    invoice_status: str
    inventory_lock: bool
    closed_date: datetime
    class Config:
        from_attributes = True

class LeadBase(BaseModel):
    name: str
    email: str
    phone: str
    company: Optional[str] = None
    budget: Optional[float] = 0
    status: Optional[str] = "Hot"
    stage: Optional[str] = "New Lead"

class LeadCreate(LeadBase):
    pass

class Lead(LeadBase):
    id: int
    owner_id: int
    created_at: datetime
    deal: Optional[Deal] = None
    class Config:
        from_attributes = True

class PropertyBase(BaseModel):
    title: str
    location: str
    price: float
    status: str = "Available"
    type: str
    image_url: Optional[str] = None

class PropertyCreate(PropertyBase):
    pass

class Property(PropertyBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class DashboardStats(BaseModel):
    total_revenue: float
    active_leads: int
    conversion_rate: float
    pipeline_value: float