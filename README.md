# 🌌 Digital Time Capsule

A web application that lets users write messages, store memories, or upload photos/videos to be unlocked at a future date.

## 📝 Overview

The Digital Time Capsule is a full-stack web application that allows users to create time capsules with messages, photos, or videos that are locked until a specified future date. When the date arrives, users receive notifications and can view their capsules.

## 🌟 Features

### User Features
- **User Authentication**: Sign up and log in functionality
- **Create Capsules**: Create time capsules with text content and set unlock dates
- **Dashboard**: View all created capsules with countdown timers
- **Privacy**: Set capsules as private or shared
- **Notifications**: Email notifications when capsules unlock (planned)

### Technical Features
- **Full-Stack Application**: React frontend with Node.js/Express backend
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Scheduled Tasks**: Automatic capsule unlocking using node-cron
- **Responsive Design**: Mobile-friendly UI with TailwindCSS

## 🏗️ Tech Stack

### Frontend
- React 18
- Vite
- React Router v6
- TailwindCSS
- Axios
- React Countdown

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt.js for password hashing
- node-cron for scheduled tasks
- nodemailer for email notifications

## 📁 Project Structure

```
digital-time-capsule/
├── frontend/           # React frontend application
├── backend/            # Node.js/Express backend API
├── DATABASE_SCHEMA.md  # Database schema documentation
├── API_ROUTES.md       # API documentation
└── PROJECT_STRUCTURE.md # Complete project structure documentation
```

For detailed information about each part of the project, see:
- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Database Schema](DATABASE_SCHEMA.md)
- [API Routes](API_ROUTES.md)
- [Project Structure](PROJECT_STRUCTURE.md)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install backend dependencies:
```bash
cd ../backend
npm install
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Development

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. Start the frontend development server:
```bash
cd ../frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🗄️ Database Schema

The application uses MongoDB with two main collections:

1. **Users**: Store user account information
2. **Capsules**: Store time capsule data

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for detailed schema information.

## 🔄 API Endpoints

The backend provides RESTful API endpoints for:
- User authentication (register, login, logout)
- Capsule management (create, read, update, delete)
- Scheduled capsule unlocking

See [API_ROUTES.md](API_ROUTES.md) for detailed API documentation.

## 🛠️ Future Enhancements

- Media support (photos, videos, audio)
- Capsule sharing with other users
- End-to-end encryption for capsule contents
- AI-generated "future predictions"
- Public capsule browsing
- SMS notifications
- Two-factor authentication

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thanks to all the open-source projects that made this application possible
- Special thanks to the developers of React, Node.js, Express, and MongoDB