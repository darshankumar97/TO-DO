# Frontend Developer Task - Complete Implementation

## 🎯 Project Overview
Successfully built a scalable web application with authentication, user dashboard, and task management system. The application consists of a Next.js frontend and Node.js/Express backend with Prisma ORM and SQLite database.

## ✅ Deliverables Completed

### 1. Frontend (Next.js + React + Tailwind)
- **Location**: `frontend/` directory
- **Features**:
  - ✓ Home page with welcome message
  - ✓ User registration page
  - ✓ User login page  
  - ✓ Protected dashboard with task CRUD
  - ✓ Navigation bar with conditional login/logout
  - ✓ React Context for authentication state
  - ✓ Axios integration for API calls
  - ✓ Responsive Tailwind CSS styling

### 2. Backend (Node.js + Express + Prisma)
- **Location**: `backend/` directory
- **Features**:
  - ✓ JWT-based authentication (register/login)
  - ✓ User profile endpoint
  - ✓ Task CRUD operations (Create, Read, Update, Delete)
  - ✓ Middleware for token validation
  - ✓ Prisma ORM with SQLite database
  - ✓ Database migrations and seeding
  - ✓ Input validation
  - ✓ Error handling

### 3. Database
- **Type**: SQLite (`backend/prisma/dev.db`)
- **Models**:
  - User (id, email, name, password_hash)
  - Task (id, title, description, completed, userId)
- **Seeding**: Admin user created with email: `admin@example.com`, password: `password`

### 4. Documentation
- ✓ Root level README.md
- ✓ Frontend README.md with setup instructions
- ✓ Backend README.md with API documentation
- ✓ Postman collection (postman_collection.json)
- ✓ Scaling notes (scaling_note.md)

## 🚀 How to Run

### Prerequisites
- Node.js 18+ installed
- npm package manager

### Backend Setup
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
node index.js
# Server runs on http://localhost:4000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Server runs on http://localhost:3001
```

## 🔐 Authentication Flow
1. User navigates to `/register` or `/login`
2. Credentials submitted to backend `/api/auth/register` or `/api/auth/login`
3. Backend returns JWT token on successful authentication
4. Frontend stores token in localStorage
5. Frontend includes token in Authorization header for API requests
6. Protected routes check for valid token and user profile

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/profile` - Get current user profile (protected)
- `PUT /api/profile` - Update user profile (protected)

### Tasks
- `POST /api/tasks` - Create task (protected)
- `GET /api/tasks` - List all tasks for user (protected)
- `GET /api/tasks/:id` - Get specific task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## 🛠️ Technology Stack
- **Frontend**: Next.js 14, React 18.2, Tailwind CSS, Axios
- **Backend**: Node.js, Express, Prisma, SQLite
- **Authentication**: JWT (jsonwebtoken), bcrypt
- **Build Tools**: npm, webpack, PostCSS

## 📝 Test Credentials
- Email: `admin@example.com`
- Password: `password`

## 🔧 Troubleshooting

### Frontend JSX Error (Fixed)
- **Issue**: "jsxDEV is not a function" error
- **Cause**: NODE_ENV was set to 'production' instead of 'development'
- **Solution**: Added `process.env.NODE_ENV = 'development'` to `next.config.js`

### Port Already in Use
- **Frontend**: Use `npm run dev -- --port 3002` for different port
- **Backend**: Change PORT in `.env` file

## 📚 Project Structure
```
frontend_development_task/
├── frontend/                 # Next.js application
│   ├── pages/               # Page components
│   ├── components/          # Reusable components
│   ├── utils/               # Helper functions and auth context
│   ├── styles/              # Global CSS
│   └── package.json
├── backend/                 # Express server
│   ├── index.js            # Main server file
│   ├── middleware/          # Auth middleware
│   ├── prisma/             # Database schema and migrations
│   ├── scripts/            # Utility scripts
│   └── package.json
├── README.md               # Main documentation
└── postman_collection.json # API testing
```

## ✨ Features Implemented
- User authentication with JWT tokens
- Secure password hashing with bcrypt
- Protected API endpoints
- Task management (CRUD operations)
- Responsive web interface
- Database persistence with Prisma
- API documentation
- Deployment-ready architecture

## 🎓 Learning Outcomes
This project demonstrates:
- Full-stack development (frontend + backend)
- REST API design and implementation
- Authentication and authorization
- Database design with ORM
- Component-based UI architecture
- API integration from frontend
- Production-ready code practices

---

**Status**: ✅ Complete and Running
**Frontend**: http://localhost:3001/
**Backend**: http://localhost:4000/
