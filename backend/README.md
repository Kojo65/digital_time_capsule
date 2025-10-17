# Digital Time Capsule - Backend

This is the backend for the Digital Time Capsule application, built with Node.js and Express.

## Features

- User authentication with JWT
- CRUD operations for time capsules
- MongoDB data storage with Mongoose
- Scheduled jobs for automatic capsule unlocking
- Email notifications (planned)

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Tokens (JWT) for authentication
- bcrypt.js for password hashing
- node-cron for scheduled tasks
- nodemailer for email notifications

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Navigate to the backend directory:
```bash
cd backend
```

3. Install dependencies:
```bash
npm install
```

4. Set up environment variables:
```bash
cp .env.example .env
```
Edit the `.env` file with your configuration.

### Development

To start the development server:
```bash
npm run dev
```

The server will be available at http://localhost:5000

### Production

To start the production server:
```bash
npm start
```

## Project Structure

```
backend/
├── models/          # Mongoose models
├── routes/          # Express routes
├── jobs/            # Scheduled jobs
├── .env.example     # Environment variables template
├── package.json     # Dependencies and scripts
└── server.js        # Main server file
```

## Environment Variables

Create a `.env` file in the root of the backend directory with the following variables:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing
- `PORT`: Server port (default: 5000)
- `EMAIL_HOST`: SMTP host for email notifications
- `EMAIL_PORT`: SMTP port
- `EMAIL_USER`: SMTP username
- `EMAIL_PASS`: SMTP password

## API Documentation

See [API_ROUTES.md](../API_ROUTES.md) for detailed API documentation.

## Available Scripts

- `npm run dev`: Start development server with nodemon
- `npm start`: Start production server

## Database Schema

See [DATABASE_SCHEMA.md](../DATABASE_SCHEMA.md) for detailed database schema information.

## Learn More

To learn more about the technologies used:

- [Node.js Documentation](https://nodejs.org/)
- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)