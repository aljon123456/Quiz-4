# Project Management System - React Frontend

A ClickUp-like project management system built with React, Redux Toolkit, and TypeScript.

## 🚀 Features

### Authentication
- JWT-based authentication with access and refresh tokens
- Login page with secure token storage
- Automatic token refresh on expiration
- Logout functionality

### Role-Based Access Control (RBAC)
- **ADMIN**: Full access to all features (projects, users, tasks)
- **MANAGER**: Can create and manage projects and tasks, view/manage users
- **USER**: Can view assigned projects and tasks

### Pages & Features

#### 1. Dashboard
- View all projects (role-based filtering)
- Table layout with project details
- Click row to navigate to project details
- Create project button (ADMIN only)

#### 2. Project Detail
- Full project information display
- Task list with status tracking
- Create task button (ADMIN & MANAGER only)
- Hours tracking and date information

#### 3. Project Create
- Form to create new projects
- Assign users to projects (ADMIN only)
- Date range selection
- Description field

#### 4. Task Create
- Role-based user assignment
- ADMIN assigns to MANAGER or USER
- MANAGER assigns to USER only
- Dynamic user dropdown

#### 5. User Management
- View all users (ADMIN only)
- Create new users with role assignment
- User list with role badges

#### 6. Authentication
- Secure login page
- JWT token management
- Protected routes

## 📁 Project Structure

```
src/
├── api/
│   └── axiosConfig.ts          # Axios instance with JWT interceptors
├── redux/
│   ├── store.ts                # Redux store configuration
│   ├── hooks.ts                # Typed Redux hooks
│   └── slices/
│       ├── authSlice.ts        # Authentication state & thunks
│       ├── projectSlice.ts     # Project state & thunks
│       ├── taskSlice.ts        # Task state & thunks
│       └── userSlice.ts        # User state & thunks
├── routes/
│   └── ProtectedRoute.tsx      # Route guard component
├── pages/
│   ├── Login.tsx               # Login page
│   ├── Dashboard.tsx           # Projects dashboard
│   ├── ProjectDetail.tsx       # Project detail view
│   ├── ProjectCreate.tsx       # Create project form
│   ├── TaskCreate.tsx          # Create task form
│   ├── UserList.tsx            # User management list
│   └── UserCreate.tsx          # Create user form
├── components/
│   └── Layout.tsx              # Main layout with sidebar
├── types/
│   └── index.ts                # TypeScript interfaces
├── App.tsx                     # Main app with routing
├── App.css                     # Global styles
├── main.tsx                    # Entry point
└── index.css                   # Base styles
```

## 🔧 Tech Stack

- **React** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client with JWT handling
- **TypeScript** - Type safety
- **Vite** - Build tool

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

Server runs on `http://localhost:3000`

## 🔐 API Configuration

Update the API base URL in `src/api/axiosConfig.ts`:

```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
```

## 📡 API Endpoints (Expected)

```
POST   /api/token/               # Login
POST   /api/token/refresh/       # Refresh token
GET    /api/v1/projects          # List projects
GET    /api/v1/projects/:id      # Get project detail
POST   /api/v1/projects/create/  # Create project
POST   /api/v1/projects/:id/task/create/  # Create task
GET    /api/v1/users             # List users
POST   /api/v1/users/create/     # Create user
```

## 🔐 Authentication Flow

1. User logs in with credentials
2. Backend returns access & refresh tokens
3. Tokens stored in localStorage
4. Role stored in Redux auth state
5. All subsequent requests include Bearer token
6. Token expiration handled via refresh token
7. 401 responses trigger automatic logout

## 🛡️ Route Protection

Routes are protected based on user role:
- `/dashboard` - All authenticated users
- `/project/:id` - All authenticated users
- `/project/:id/task/create` - ADMIN, MANAGER only
- `/project/create` - ADMIN only
- `/user` - ADMIN only
- `/user/create` - ADMIN only

Unauthorized access redirects to dashboard.

## 🎨 UI Features

- Clean, minimal design
- Responsive layout
- Status badges for projects/tasks
- Role-based UI visibility
- Loading states
- Error handling
- Form validation

## 🚦 Redux Slices

### authSlice
- `loginUser` - Async thunk for login
- `logout` - Clear auth state
- `setAccessToken` - Update token
- `clearError` - Clear error message

### projectSlice
- `fetchProjects` - Get all projects
- `fetchProjectDetail` - Get project by ID
- `createProject` - Create new project

### taskSlice
- `createTask` - Create task in project

### userSlice
- `fetchUsers` - Get all users
- `createUser` - Create new user

## � Partner Backend Repository

This frontend application works with the following backend repository:
- **Repository**: https://github.com/Monicarawr/hauvas.git
- **Partner**: Monica Ramirez (Backend Development)

Make sure to clone and run the backend server alongside this frontend for full functionality.

## �📝 Notes

- All data comes from API (no hardcoded dummy data)
- RBAC enforced at both UI and route level
- Proper error handling with user feedback
- Type-safe Redux with TypeScript
- Clean component structure with React hooks
- Responsive design for mobile devices

## 🔄 Build

```bash
npm run build
```

Builds optimized production bundle in `dist/`

---

**Important**: Ensure your backend API is running and accessible at the configured base URL.
