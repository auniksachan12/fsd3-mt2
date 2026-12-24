# Campus Event Registration System

## Technology Stack
- React.js (Vite)
- Node.js
- Express.js
- MongoDB
- Mongoose

## Features
- Add and view campus events
- Delete events
- Student registration
- Prevent duplicate registrations
- View registered students
- Dashboard statistics

## Backend Setup

cd backend
npm install

Create .env and configure MongoDB.

npm run dev

## Frontend Setup

cd frontend
npm install

Create .env and configure the API URL.

npm run dev

## API Endpoints

POST /api/events
GET /api/events
DELETE /api/events/:id

POST /api/registrations
GET /api/registrations

## Database
CampusEventDB

Collections:
- events
- registrations