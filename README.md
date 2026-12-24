# Campus Event Registration System
# 🚀 Live Deployment Links

- **Frontend (React):** [Add Frontend Deployment Link](YOUR_FRONTEND_DEPLOYMENT_URL)
- **Backend (Express API):** [Add Backend Deployment Link](YOUR_BACKEND_DEPLOYMENT_URL)

---


## Project Overview
The Campus Event Registration System is a full-stack web application developed to manage campus events and student registrations. It allows administrators to add, view, and delete events, while students can register for available events.

## Technology Stack
- **Frontend:** React.js (Vite)
- **Backend:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **API:** REST API using Fetch API

## Features

### 1. Dashboard
- Display total number of events.
- Display total number of student registrations.

### 2. Event Management
- Add new campus events.
- View all available events.
- Delete existing events.
- Event categories include Workshop, Seminar, Hackathon, and Competition.

### 3. Student Registration
- Register students for available events.
- Select an event from the event list.
- Validate all required fields.
- Prevent duplicate registration for the same event.

### 4. View Registrations
- Display all registered students.
- Show student name, roll number, email, and department.
- Display the event selected by each student.

## Project Folder Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Installation and Setup

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd fsd3-mt2
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
```

Start backend:

```bash
npm run dev
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Open the application at:

http://localhost:5173

## REST API Endpoints

### Event APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/events | Add new event |
| GET | /api/events | Get all events |
| DELETE | /api/events/:id | Delete event |

### Student Registration APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/registrations | Register student |
| GET | /api/registrations | Get all registrations |

## Database

Database Name: **CampusEventDB**

Collections:
- events
- registrations

Both collections use Mongoose schemas with timestamps enabled.

## Student Details

- **Name:** Anuj Pratap Singh
- **Roll Number:** 2500320100245
- **Department:** Computer Science and Engineering
- **Section:** CSE 14

## Conclusion

The Campus Event Registration System provides an efficient platform for managing campus events and student registrations. It integrates React.js, Node.js, Express.js, and MongoDB to provide a complete full-stack web application.