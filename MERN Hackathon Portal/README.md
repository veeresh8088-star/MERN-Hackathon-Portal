# MERN Hackathon Portal (Minimal)

This repository contains a minimal MERN (MongoDB, Express, React, Node) hackathon portal.

Structure:
- backend/  -> Express server and MongoDB (Mongoose) models
- frontend/ -> React single-page app

Quick start (local):
1. Start MongoDB (e.g. mongod).
2. Backend:
   ```
   cd backend
   npm install
   npm run dev
   ```
3. Frontend:
   ```
   cd frontend
   npm install
   npm start
   ```
Notes:
- Backend expects MongoDB at mongodb://127.0.0.1:27017/mern_hackathon by default or set MONGODB_URI environment variable.
- Frontend talks to backend at http://localhost:5000/api by default. Set REACT_APP_API_URL to change it.
