# Digital Time Capsule - Frontend

This is the frontend for the Digital Time Capsule application, built with React and Vite.

## Features

- User authentication (register/login/logout)
- Create time capsules with messages and unlock dates
- View all capsules in a dashboard
- See countdown timers for capsule unlock dates
- Responsive design with TailwindCSS

## Tech Stack

- React 18
- Vite
- React Router v6
- TailwindCSS
- Axios for API requests
- React Countdown for timers

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

### Development

To start the development server:
```bash
npm run dev
```

The application will be available at http://localhost:3000

### Building for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
├── contexts/        # React contexts
├── pages/           # Page components
├── App.css         # Global styles
├── App.jsx         # Main app component
└── main.jsx        # Entry point
```

## Environment Variables

The frontend application proxies API requests to the backend server. By default, it expects the backend to be running on http://localhost:5000.

To configure the proxy, modify the `vite.config.js` file.

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Learn More

To learn more about the technologies used:

- [React Documentation](https://reactjs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [TailwindCSS Documentation](https://tailwindcss.com/)