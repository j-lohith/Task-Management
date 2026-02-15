# Task Management Application

A full-stack task management application built with Node.js, Express, MongoDB, and React. Users can register, login, and manage their personal tasks with features like filtering, sorting, and status tracking.

## Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT for authentication
- bcryptjs for password hashing

**Frontend:**
- React
- React Router
- Axios for API calls
- Context API for state management

## Project Structure

```
assignment/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.js
    │   │   ├── TaskList.js
    │   │   └── TaskFilters.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Register.js
    │   │   ├── Login.js
    │   │   └── Dashboard.js
    │   ├── services/
    │   │   ├── authService.js
    │   │   └── taskService.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Environment Variables

### Backend

Create a `.env` file in the `backend` directory with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_key_here_change_in_production
```

### Frontend

The frontend uses a default API URL of `http://localhost:5000/api`. If your backend runs on a different URL, create a `.env` file in the `frontend` directory:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the environment variables mentioned above.

4. Make sure MongoDB is running on your system.

5. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000` by default.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` by default.

## Running Locally

1. Start MongoDB on your system (if using local MongoDB).

2. Open two terminal windows:
   - Terminal 1: Run the backend server (`cd backend && npm start`)
   - Terminal 2: Run the frontend server (`cd frontend && npm start`)

3. Open your browser and navigate to `http://localhost:3000`

4. Register a new account or login with existing credentials.

## Authentication Flow

1. User registers with name, email, and password.
2. Password is hashed using bcrypt before saving to database.
3. Upon successful registration, a JWT token is generated and returned.
4. User can login with email and password to receive a JWT token.
5. JWT token is stored in localStorage on the frontend.
6. All task-related API requests include the JWT token in the Authorization header.
7. Backend middleware validates the token and attaches user information to the request.
8. Users can only access and modify their own tasks.

## Task Management

Tasks are linked to users through a `user` field in the Task model that references the User's ObjectId. When a user creates a task, their user ID is automatically attached. All task queries filter by the logged-in user's ID, ensuring users only see and can modify their own tasks.

### Task Features

- Create tasks with title, description, and status
- Update existing tasks
- Delete tasks
- Filter tasks by status (pending, in-progress, completed)
- Sort tasks by creation date (newest or oldest)

### Task Status

Tasks can have one of three statuses:
- `pending`: Task is not yet started
- `in-progress`: Task is currently being worked on
- `completed`: Task is finished

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks (Protected Routes)

- `GET /api/tasks` - Get all tasks for logged-in user (supports `?status=` and `?sort=` query params)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

All task routes require a valid JWT token in the Authorization header: `Bearer <token>`

