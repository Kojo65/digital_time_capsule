# Digital Time Capsule - Project Structure

## Overview
This document provides a comprehensive overview of the Digital Time Capsule application's project structure, including both frontend and backend components.

## Project Structure

```
digital-time-capsule/
├── frontend/
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CapsuleCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CreateCapsule.jsx
│   │   │   └── ViewCapsule.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Capsule.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── capsules.js
│   ├── jobs/
│   │   └── unlockCapsules.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── DATABASE_SCHEMA.md
├── API_ROUTES.md
└── PROJECT_STRUCTURE.md
```

## Frontend Structure (React + Vite)

### Root Files
- `index.html`: Main HTML template
- `package.json`: Project dependencies and scripts
- `vite.config.js`: Vite configuration with proxy setup

### src/ Directory
- `main.jsx`: Entry point for the React application
- `App.jsx`: Main application component with routing
- `App.css`: Global styles

### src/assets/
Static assets like images, icons, etc.

### src/components/
Reusable UI components:
- `Navbar.jsx`: Navigation bar with authentication links
- `CapsuleCard.jsx`: Display component for capsule previews
- `ProtectedRoute.jsx`: Route guard for authenticated pages

### src/contexts/
React context providers:
- `AuthContext.jsx`: Authentication state management

### src/pages/
Page components for different routes:
- `Home.jsx`: Landing page for the application
- `Login.jsx`: User login page
- `Register.jsx`: User registration page
- `Dashboard.jsx`: User's capsule dashboard
- `CreateCapsule.jsx`: Form for creating new capsules
- `ViewCapsule.jsx`: Page for viewing capsule details

## Backend Structure (Node.js + Express)

### Root Files
- `package.json`: Project dependencies and scripts
- `server.js`: Main server entry point
- `.env.example`: Template for environment variables

### models/
Mongoose data models:
- `User.js`: User schema and model
- `Capsule.js`: Capsule schema and model

### routes/
Express route handlers:
- `auth.js`: Authentication routes (register, login, logout, status)
- `capsules.js`: Capsule CRUD operations

### jobs/
Background tasks:
- `unlockCapsules.js`: Cron job to unlock capsules on schedule

## Database Schema

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for detailed database schema information.

## API Routes

See [API_ROUTES.md](API_ROUTES.md) for detailed API documentation.

## Development Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
# Copy .env.example to .env and configure
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

### Environment Variables
The backend requires the following environment variables:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Server port (default: 5000)

## Features Implemented

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Protected routes for authenticated users

### Capsule Management
- Create time capsules with title, content, and unlock date
- Set visibility (private/shared)
- View all capsules in dashboard
- View individual capsule details
- Update and delete capsules

### Scheduled Unlocking
- Automatic capsule unlocking via cron job
- Time-based unlocking of capsules

### UI Components
- Responsive design with TailwindCSS
- Countdown timers for capsule unlock dates
- Form validation and error handling
- Navigation between pages

## Future Enhancements

### Media Support
- Photo and video uploads
- Integration with cloud storage services (AWS S3, Cloudinary)

### Advanced Features
- Capsule sharing with other users
- Encryption for capsule contents
- AI-generated "future predictions"
- Public capsule browsing

### Notifications
- Email notifications when capsules unlock
- SMS notifications (with Twilio integration)

### Security Improvements
- Two-factor authentication
- End-to-end encryption for capsule contents
- Rate limiting and security headers

## Deployment Considerations

### Production Build
Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
npm start
```

### Hosting Options
- Frontend: Vercel, Netlify, or static hosting
- Backend: Heroku, AWS, DigitalOcean, or any Node.js hosting
- Database: MongoDB Atlas for cloud MongoDB hosting

### Environment Configuration
Ensure all environment variables are properly set in production:
- Use secure JWT secret in production
- Configure proper MongoDB connection string
- Set up email service for notifications