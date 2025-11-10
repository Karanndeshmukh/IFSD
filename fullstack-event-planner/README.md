# CommunityTree Event Planner

One-line: CommunityTree is a community events platform with gamified UX for discovering, joining, and creating local events.

## Features
- Browse featured events
- Adventure zones (categories)
- Gamified user profile (levels, badges, spark points)
- Create & join events

## Tech stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Styling: CSS

## Quick start (development)

Prerequisites: Node 18+, npm

1) Backend

```powershell
cd fullstack-event-planner/backend
npm install
# copy .env.example -> .env and fill values
npm run dev
```

2) Frontend

```powershell
cd fullstack-event-planner/frontend
npm install
npm run dev
# open the Vite URL (usually http://localhost:5173)
```

## Environment variables
See `.env.example` for required variables. Do NOT commit secrets.

## Tests
Run backend tests (if present):

```powershell
cd fullstack-event-planner/backend
npm test
```

## Deployment
Deploy frontend to Vercel/Netlify and backend to Render/Heroku/Vercel Serverless. Add the production API URL to `VITE_API_URL`.

## Rubric mapping / grading notes
- UI: `frontend/src/pages/Home.jsx`, `frontend/src/styles.css`
- Auth/context: `frontend/src/context/AuthContext.jsx`
- API routes: `backend/routes/*` (see README in backend)
- Tests: `backend/tests` (if included)

## Screenshots
Add screenshots under `docs/` and reference them here.

## License
MIT

---
_Generated helper README. Edit to match final project details and screenshots._
# Community Event Planner

A full-stack application for managing community events, built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- User Authentication (Signup/Login)
- JWT-based protected routes
- Create and browse community events
- Responsive React frontend
- RESTful API backend

## Project Structure

```
fullstack-event-planner/
├── backend/
│   ├── config/
│   │   └── db.js         # Database connection
│   ├── models/
│   │   ├── User.js      # User schema
│   │   └── Event.js     # Event schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── eventRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── eventController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── utils/
│       └── generateToken.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── context/
│   └── public/
```

## Setup & Running

### Prerequisites
- Node.js (16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup
1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file with:
```
MONGO_URI=mongodb://127.0.0.1:27017/community-event-planner
JWT_SECRET=your_jwt_secret
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup
1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The frontend runs at http://localhost:3000 and expects the backend at http://localhost:5000/api.

## API Documentation

### Auth Endpoints
- POST /api/auth/signup - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user (protected)

### Event Endpoints
- GET /api/events - List all events (protected)
- POST /api/events - Create new event (protected)
- GET /api/events/:id - Get event details (protected)
- PUT /api/events/:id - Update event (protected)
- DELETE /api/events/:id - Delete event (protected)

## Security Notes
- Never commit .env files
- Change JWT_SECRET in production
- Use HTTPS in production
- Input validation implemented on both frontend and backend
- Protected routes using JWT authentication

## Implemented Features
1. User Authentication
   - Signup with name, email, password
   - Login with email/password
   - JWT token-based session management

2. Event Management
   - Create new community events
   - View list of all events
   - Protected routes for authenticated users
   - Event details include title, description, date, location

3. Frontend Features
   - Responsive design
   - Protected route components
   - Global auth context
   - Axios service for API calls

4. Backend Architecture
   - MVC pattern
   - Middleware for auth
   - MongoDB with Mongoose
   - RESTful API design

## Course Requirements Coverage
- ✓ Frontend Development
- ✓ Backend Development
- ✓ Database Integration
- ✓ Authentication
- ✓ Protected Routes
- ✓ API Documentation
- ✓ Project Structure
- ✓ Code Organization
