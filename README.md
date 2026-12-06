# FitTrack Pro

## Project Overview

FitTrack Pro is a full-stack fitness tracking application that I developed as part of my Software Development coursework. The application allows users to create an account, track workouts, log meals, record body weight, and create personal fitness goals. Users can view their progress through a dashboard that summarizes their activity and displays weight trends over time.

The project follows a MERN-style architecture with a React frontend, Express backend, and MongoDB Atlas database. The application is deployed using Vercel, Render, and MongoDB Atlas.

---

# Features

## User Registration and Authentication

- Create a new user account
- Login with email and password
- Passwords are hashed using bcryptjs before being stored
- Authentication is implemented using JWT token generation and login validation
- Authentication state is managed through React context
- Access to application features requires a logged-in user
- Logout functionality

## Workout Tracking

Users can:

- Add workouts
- Record exercise type
- Record workout duration
- Record workout date
- View workout history

## Nutrition Tracking

Users can:

- Record meals
- Track calorie intake
- View previously entered nutrition records

## Weight Tracking

Users can:

- Record weigh-ins
- View weight history
- Monitor changes over time

## Fitness Goals

Users can create and update personal goals such as:

- Target weight
- Calorie goals
- Workout frequency goals

The dashboard displays progress toward those goals.

## Dashboard

The dashboard brings together information from multiple features and displays:

- Total workouts
- Total meals tracked
- Total calories consumed
- Goal progress

## Weight Progress Chart

Weight data is displayed on a chart so users can easily visualize trends over time.

---

# Technology Stack

## Frontend

- React
- React Router
- Vite
- Recharts
- CSS

## Backend

- Node.js
- Express

## Database

- MongoDB Atlas
- Mongoose

## Authentication

- JSON Web Token (JWT)
- bcryptjs

## Testing

- Vitest
- React Testing Library

# CI/CD and Hosting

## Continuous Integration
- GitHub Actions

## Frontend Deployment
- Vercel

## Backend Deployment
- Render

## Database Deployment
- MongoDB Atlas

---

# Architecture Overview

The project is organized into separate frontend and backend applications.

## Frontend Structure

The frontend is responsible for:

- User interface
- Page navigation
- Form validation
- API calls
- Data visualization

Frontend folders include:

```text
src/
├── components
├── contexts
├── pages
├── services
└── assets
```

## Backend Structure

The backend is responsible for:

- Business logic
- Authentication
- Database access
- API endpoints

Backend folders include:

```text
FitTrackBackend/
├── config
├── controllers
├── models
├── routes
└── server.js
```

---

# Design Patterns

## 1. Context Pattern

I used the Context Pattern through React's AuthContext to manage authentication information throughout the application.

Without Context, I would have needed to pass user information through multiple layers of components. Using Context allowed authentication state to be shared across the entire application from one location.

## 2. Service Layer Pattern

I created service files to separate API communication from the React pages.

Examples include:

- authService.js
- workoutService.js
- nutritionService.js
- weightService.js
- goalService.js

I chose this approach so that page components remain focused on displaying data while the service files handle communication with the backend.

## 3. MVC-Inspired Backend Structure

The backend follows a Model-View-Controller style organization:

```text
Routes
↓
Controllers
↓
Models
↓
MongoDB
```

This structure helped keep database logic, business logic, and API routing separated and easier to maintain as the project grew.

As the project expanded from a simple workout tracker to include nutrition tracking, weight tracking, goal management, dashboards, and reporting features, these design patterns helped keep the code organized and manageable. They also made it easier to add new features without significantly changing existing functionality.
---

# Installation and Setup

## Clone the Repository

```bash
git clone https://github.com/JacobCogdell/FitTrackPro.git
cd FitTrackPro
```

## Frontend Setup

```bash
cd FitTrack
npm install
npm run dev
```

## Backend Setup

```bash
cd FitTrackBackend
npm install
npm run dev
```

---

# Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

# Testing

The frontend uses Vitest and React Testing Library.

Run tests using:

```bash
cd FitTrack
npm test
```

Current tests verify:

- Login page rendering
- Registration page rendering
- Workout history page rendering
- Workout creation functionality
- Nutrition page rendering
- Weight entry page rendering
- Goal management page rendering
- Goal data loading
- Service failure and error-handling scenarios

The project also includes error-handling tests that verify application pages continue to function when backend service calls fail.
---

# Continuous Integration

This project uses GitHub Actions for automated validation. The frontend is deployed through Vercel, the backend is deployed through Render, and application data is stored in MongoDB Atlas.
The workflow automatically:

1. Installs frontend dependencies
2. Runs the Vitest test suite
3. Builds the React application
4. Installs backend dependencies
5. Verifies the backend can be set up successfully
6. On a merge, Render automatically deploys the latest backend code from GitHub.
7. If a model is updated, the deployed application begins using the updated model after the backend is redeployed without requiring a separate database deployment process.


One benefit I discovered while implementing the workflow was that it identified issues that were not being caught locally. For example, GitHub Actions exposed a case-sensitive file import problem and a user authentication edge case that required additional error handling.

---

# Troubleshooting

## Tests Pass Locally but Fail in GitHub Actions

Issue:

Some imports worked on Windows but failed on GitHub Actions.

Cause:

GitHub Actions runs on Linux, which uses case-sensitive file paths.

Resolution:

Verify that import statements match file names exactly.

---

## Workout Page Error

Issue:

The Workouts page attempted to load workout data before a valid user object was available.

Resolution:

Added null-check validation before accessing user properties.

---

## Route Not Found Errors

Issue:

New API endpoints may return "Cannot GET" or "Cannot POST" errors after deployment.

Resolution:

Verify the route is registered in server.js and redeploy the backend service.

---

# Future Improvements

Potential future enhancements include:

- User profile management
- Additional dashboard analytics
- Expanded reporting features
- Mobile-responsive improvements
- More comprehensive automated testing

---

# Deployments
## Jira Project Backlog
https://jacobcogdell.atlassian.net/jira/software/projects/FPJRC/boards/3/backlog

## GitHub Repo:
https://github.com/JacobCogdell/FitTrackPro

## Frontend: Vercel Deployment:
https://fit-track-pro-two.vercel.app/

## Backend: Render Deployment:
https://fittrackpro-49w5.onrender.com 

---

# Author

Jacob Cogdell
Fall 2026