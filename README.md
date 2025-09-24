# Hackathon Registration Website

A comprehensive registration system for hackathon problem statements with concurrency handling.

## Features

### User Side
- **Landing Page**: Clean, professional UI with problem statement selection
- **Registration Flow**: Team registration with unique team numbers
- **Problem Statement Cards**: Responsive grid layout with selection limits
- **Real-time Validation**: Form validation and success notifications

### Admin Side
- **Secure Login**: JWT-based authentication
- **Dashboard**: Searchable/sortable table of all registrations
- **PDF Export**: Download registration data in PDF format

## Tech Stack

- **Frontend**: React.js + TypeScript + TailwindCSS
- **Backend**: Node.js + Express.js
- **Database**: Firebase Firestore (with atomic transactions)
- **Authentication**: JWT
- **PDF Generation**: PDFKit

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Firebase project

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Configure your environment variables
npm run dev
```

## Environment Variables

Create a `.env` file in the backend directory with:

```
PORT=5000
JWT_SECRET=your_jwt_secret_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin_password_here
FIREBASE_PROJECT_ID=your_firebase_project_id
```

## Concurrency Handling

The system uses Firestore transactions to ensure that only 3 teams can select each problem statement, even under simultaneous requests. This prevents race conditions and maintains data consistency.

## API Endpoints

- `POST /api/register` - Team registration
- `GET /api/problem-statements` - Get available problem statements
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/registrations` - Get all registrations
- `GET /api/admin/export-pdf` - Export registrations as PDF# Problem-statements-Registration-Page
# Problem-statements-Registration-Page
# Problem-statements
