# Community Event Planner

This is a full-stack Community Event Planner app scaffolded for the "Introduction to Full Stack Development" project.

Structure:
- backend/: Express + MongoDB API
- frontend/: React + Vite UI

Quick start (development):

1. Backend

- Install dependencies:

  cd backend
  npm install

- Create `.env` and set `MONGODB_URI`, `JWT_SECRET`.
- Start server:

  npm run dev

2. Frontend

- Install dependencies:

  cd frontend
  npm install

- Start dev server:

  npm run dev

Open http://localhost:3000

Notes:
- The frontend assumes the backend runs on http://localhost:5000
- The project includes gamification basics: `points` on `User` and `pointsReward` on `Event`.
- Replace placeholder secrets before production.
