# 🏰 VaultEstate: Luxury Real Estate CRM & ERP

> **The Operating System for High-End Real Estate.**
> A unified platform merging Lead Management (CRM) with Financial Automation (ERP).

## 👥 Team & Contributors
* **Krrish Raj Kannojia** - Full Stack & Backend Architecture
* **Siddhi** - Frontend UI/UX & React Components

## 🚀 Key Features
* **Unified Workflow:** Seamlessly converts "Closed Won" leads into financial invoices.
* **Automated Reporting:** Generates PDF Executive Reports & Invoices on the fly.
* **Luxury UX:** A "Dark Mode" Gold/Black aesthetic designed for high-net-worth interactions.
* **Pipeline Management:** Drag-and-drop Kanban board for lead tracking.

## 🛠️ Tech Stack
* **Frontend:** React.js + Tailwind CSS (Vite)
* **Backend:** Python FastAPI + SQLAlchemy
* **Database:** SQLite (Relational Data Model)
* **Automation:** ReportLab (PDF Generation)

## ⚡ How to Run
1.  **Backend:**
    ```bash
    cd backend
    pip install -r requirements.txt
    uvicorn main:app --reload
    ```
2.  **Frontend:**
    ```bash
    cd frontend/crm-erp-frontend
    npm run dev
    ```
3.  **Access:** Open `http://localhost:5173`

## 🎥 Demo Flow
1.  **Register:** Create a new account (Auto-redirects to Login).
2.  **Login:** Sign in to access the secure dashboard.
3.  **Dashboard:** View real-time revenue graphs.
4.  **CRM:** Drag a lead to "Closed Won" to trigger automation.
5.  **Download:** Get the auto-generated PDF invoice.