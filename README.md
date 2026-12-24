# Campus Event Registration System

Full Stack Development MT2 practical project.

## Tech stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- Fetch API

## Folder structure
- `frontend/` React application
- `backend/` Express API
- `.env.example` files contain placeholders only

## 1. Requirements
Install Node.js and create a MongoDB database (local MongoDB or MongoDB Atlas).

## 2. Backend setup
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set your MongoDB connection string:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
```
Start backend:
```bash
npm run dev
```
API base URL: `http://localhost:5000/api`

## 3. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
```
Copy `frontend/.env.example` to `frontend/.env`.
```env
VITE_API_URL=http://localhost:5000/api
```
Start frontend:
```bash
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## 4. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/events` | Create event |
| GET | `/api/events` | List events |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations` | Register student |
| GET | `/api/registrations` | List registrations |

## 5. Example event JSON
```json
{
  "title": "Tech Workshop",
  "description": "Hands-on technology workshop",
  "category": "Workshop",
  "venue": "Auditorium",
  "eventDate": "2027-01-15",
  "maxParticipants": 100
}
```

## 6. Example registration JSON
```json
{
  "studentName": "Anuj Pratap Singh",
  "rollNumber": "2500320100245",
  "email": "student@example.com",
  "department": "CSE",
  "eventId": "PASTE_EVENT_ID_HERE"
}
```

## 7. GitHub submission
From the project root:
```bash
git init
git add .
git commit -m "Campus Event Registration System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fsd3-mt2.git
git push -u origin main
```
Do not commit `.env`, `node_modules`, or credentials.

## 8. Render deployment (overview)
- Push the repository to GitHub.
- Create a Render Web Service using the repository.
- Set Root Directory to `backend`.
- Build command: `npm install`
- Start command: `npm start`
- Add `MONGO_URI` and `PORT` environment variables in Render.
- Deploy frontend separately as a Static Site with root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`.
- Set frontend environment variable `VITE_API_URL` to the deployed backend URL plus `/api`, then redeploy the frontend.
- Configure the backend CORS origin to your deployed frontend URL if you restrict CORS.

The backend below uses permissive CORS for a simple practical demo. For production, restrict allowed origins.
