# StaffSync - Human Resource Management System

A web-based HR management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).
It has three roles (HR, Manager, Employee) with JWT authentication and role-based access control.

## Features
- **HR:** manage employees (add, edit, delete), approve or reject leaves, view all attendance, post announcements
- **Manager:** review and approve or reject leave requests, create training programs and assign them to employees
- **Employee:** apply for leave, mark daily attendance, read announcements, view assigned training, update own profile
- Role-based dashboard with summary cards
- Public home page and secure login

## Tech Stack
- **Frontend:** React (Vite), Bootstrap, Axios, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Security:** JWT authentication, bcryptjs password hashing

## Project Structure
```
staffsync/
├── server/   (Express API: models, routes, middleware)
└── client/   (React frontend)
```

## How to Run

### 1. Backend
```
cd server
npm install
```
Create a `.env` file inside `server` with:
```
PORT=5000
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<any secret text>
```
Start the server:
```
npm run dev
```

### 2. Frontend
```
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Demo Accounts
Create them with `POST /api/auth/register` (for example in Postman):
| Role | Email | Password |
|---|---|---|
| HR | hr@test.com | 123456 |
| Manager | manager@test.com | 123456 |
| Employee | emp@test.com | 123456 |

## API Overview
| Route | Purpose |
|---|---|
| /api/auth | register, login |
| /api/users | employee management and own profile |
| /api/leaves | apply, approve or reject leave |
| /api/attendance | mark and view attendance |
| /api/announcements | post and read announcements |
| /api/training | training programs |

## Screenshots
![Home](screenshots/01-home.png)
![Dashboard](screenshots/03-hr-dashboard.png)
![Leaves](screenshots/05-leaves-hr.png)