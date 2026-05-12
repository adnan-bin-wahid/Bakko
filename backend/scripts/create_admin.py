#!/usr/bin/env python3
"""
Create a test admin user for PulsarChat
"""
import sys
import os

# Add the parent directory to the path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database import SessionLocal
from app.models.user import User
from app.core.security import get_password_hash

def create_admin():
    db = SessionLocal()
    
    # Check if admin already exists
    admin = db.query(User).filter(User.email == "admin@pulsarchat.com").first()
    if admin:
        print("Admin user already exists!")
        return
    
    # Create admin user
    admin_user = User(
        username="admin",
        email="admin@pulsarchat.com",
        hashed_password=get_password_hash("admin123"),
        full_name="Admin User",
        is_superuser=True,
        is_active=True
    )
    
    db.add(admin_user)
    db.commit()
    db.refresh(admin_user)
    
    print("✅ Admin user created successfully!")
    print(f"   Email: admin@pulsarchat.com")
    print(f"   Password: admin123")
    print(f"   Please change the password after first login!")
    
    db.close()

if __name__ == "__main__":
    create_admin()
