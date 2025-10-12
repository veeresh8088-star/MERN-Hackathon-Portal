# Backend (Express + MongoDB)

Instructions:
1. Install dependencies:
   ```
   cd backend
   npm install
   ```
2. Start MongoDB locally or provide a `MONGODB_URI` env var.
3. Run server:
   ```
   npm run dev
   ```
API endpoints:
- GET /api/hackathons
- POST /api/hackathons
- POST /api/hackathons/:id/register
- POST /api/submissions
- GET /api/submissions/:hackathonId
