# GoAhead — AI Commute Assistant 

> A personal AI commute assistant that protects your time by predicting when you should leave, detecting routing delays, and automatically adjusting to weather conditions.

---

## 🛠️ Tech Stack

- **Frontend (Web/Dashboard)**: Next.js + TypeScript
- **Frontend (Mobile)**: React Native + Expo + TypeScript
- **Backend (API & ML)**: Python FastAPI + Pydantic
- **Database**: PostgreSQL (Supabase / Neon)
- **Maps & Routing**: Mapbox API (and later Google Maps)

---

## 📁 Repository Structure

I am using a monorepo setup to keep the entire ecosystem together:

```
GoAhead/
├── backend/            # FastAPI Backend & Machine Learning Models
├── frontend-web/       # Next.js Web App & Dashboard
├── frontend-mobile/    # React Native Expo Mobile App
└── README.md           # This file
```