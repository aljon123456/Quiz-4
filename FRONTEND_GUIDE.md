# Project Management System - Complete Frontend

## 📋 Project Overview

A full-featured ClickUp-like project management system frontend built with React, Redux Toolkit, and TypeScript. Features role-based access control (RBAC), JWT authentication, and responsive design.

---

## 🎯 Features Implemented

### ✅ Authentication & Authorization
- JWT-based authentication with access & refresh tokens
- Automatic token refresh with interceptors
- Secure login page
- Role-based UI rendering
- Protected route guards with role validation
- Automatic logout on token expiration

### ✅ Role-Based Access Control (RBAC)
- **ADMIN**: Full system access
  - Create/view all projects
  - Create/view/manage all users  
  - Create/assign tasks
  - Access to user management dashboard

- **MANAGER**: Project & task management
  - View assigned projects
  - Create new projects
  - Assign tasks to users
  - View all users (read-only)
  - Can only assign tasks to USER role

- **USER**: Basic access
  - View assigned projects
  - View assigned tasks
  - Read-only access

### ✅ Core Features
1. **Dashboard**
   - Projects table with role-based filtering
   - Click rows to view project details
   - Create project button (ADMIN only)

2. **Project Management**
   - View full project details
   - Task list with status tracking
   - Create task functionality (ADMIN & MANAGER)
   - Hours and date tracking

3. **Task Management**
   - Create tasks with role-based user assignment
   - Dynamic user dropdown based on role
   - Task status tracking
   - Date range assignment

4. **User Management**
   - View all users (ADMIN only)
   - Create new users with role assignment
   - User profiles with role badges

5. **Navigation**
   - Persistent sidebar with role-based menu
   - Quick access buttons
   - Logout functionality

---

## 📁 Project Structure

```
src/
├── api/
│   └── axiosConfig.ts              # Axios instance + JWT interceptors
├── redux/
│   ├── store.ts                    # Redux store configuration
│   ├── hooks.ts                    # Typed Redux hooks
│   └── slices/
│       ├── authSlice.ts            # Auth state + loginUser thunk
│       ├── projectSlice.ts         # Projects state + async thunks
│       ├── taskSlice.ts            # Tasks state + createTask thunk
│       └── userSlice.ts            # Users state + async thunks
├── routes/
│   └── ProtectedRoute.tsx          # Route guard with role checking
├── pages/
│   ├── Login.tsx                   # Login page
│   ├── Dashboard.tsx               # Projects dashboard
│   ├── ProjectDetail.tsx           # Project detail view
│   ├── ProjectCreate.tsx           # Create project form
│   ├── TaskCreate.tsx              # Create task form
│   ├── UserList.tsx                # User management list
│   └── UserCreate.tsx              # Create user form
├── components/
│   └── Layout.tsx                  # Main layout + sidebar
├── types/
│   └── index.ts                    # TypeScript interfaces
├── App.tsx                         # Route configuration
├── App.css                         # Global + component styles
├── main.tsx                        # React entry point
└── index.css                       # Base styles
```

---

## 🔄 Redux State Management

### Auth Slice
```typescript
// State
{
  access_token: string | null
  refresh_token: string | null
  role: "ADMIN" | "MANAGER" | "USER" | null
  isLoading: boolean
  error: string | null
  isAuthenticated: boolean
}

// Thunks
- loginUser(credentials) → {access, refresh, role}

// Actions
- logout() → Clear all auth data
- setAccessToken(token) → Update token
- clearError() → Clear error message
```

### Project Slice
```typescript
// State
{
  projects: Project[]
  projectDetail: Project | null
  isLoading: boolean
  error: string | null
}

// Thunks
- fetchProjects() → Project[]
- fetchProjectDetail(id) → Project
- createProject(payload) → Project
```

### Task Slice
```typescript
// State
{
  isLoading: boolean
  error: string | null
}

// Thunks
- createTask({projectId, payload}) → Task
```

### User Slice
```typescript
// State
{
  users: User[]
  isLoading: boolean
  error: string | null
}

// Thunks
- fetchUsers() → User[]
- createUser(payload) → User
```

---

## 🔐 Authentication Flow

```
1. User visits /login
   ↓
2. Submit credentials
   ↓
3. dispatch(loginUser({username, password}))
   ↓
4. API returns {access, refresh, role}
   ↓
5. Store in localStorage
   ↓
6. Update Redux auth state
   ↓
7. Redirect to /dashboard
   ↓
8. Axios interceptor adds "Bearer {token}" to requests
   ↓
9. If 401: Try refresh with refresh_token
   ↓
10. If refresh fails: logout() → redirect to /login
```

### Token Persistence
- Access token stored in localStorage
- Refresh token stored in localStorage
- Role stored in localStorage
- Restored on app initialization from authSlice initialState

---

## 🛡️ Route Protection

All routes use the `<ProtectedRoute>` component:

```typescript
<ProtectedRoute 
  element={<Dashboard />} 
  requiredRoles={["ADMIN", "MANAGER", "USER"]}
/>
```

**Protection Logic:**
1. Check if authenticated → redirect to /login
2. Check if role in requiredRoles → proceed
3. Else → redirect to /dashboard

---

## 📡 API Integration

### Axios Configuration
- Base URL: `http://localhost:8000` (configurable via env)
- Request interceptor: Adds JWT token to headers
- Response interceptor: Handles 401 & token refresh
- Error handling: Automatic logout on auth failure

### Expected API Endpoints
```
POST   /api/token/                    # Login
POST   /api/token/refresh/            # Refresh token
GET    /api/v1/projects               # List projects
GET    /api/v1/projects/:id           # Get project
POST   /api/v1/projects/create/       # Create project
POST   /api/v1/projects/:id/task/create/  # Create task
GET    /api/v1/users                  # List users
POST   /api/v1/users/create/          # Create user
```

### Response Format (Expected)
```typescript
// Login Response
{
  "access": "eyJhbGc...",
  "refresh": "eyJhbGc...",
  "role": "ADMIN"
}

// Project Response
{
  "id": 1,
  "project_name": "Website Redesign",
  "project_description": "...",
  "status": "in_progress",
  "hours_consumed": 40,
  "start_date": "2024-01-15",
  "end_date": "2024-02-15",
  "tasks": [...]
}

// Task Response
{
  "id": 1,
  "task_name": "Design mockups",
  "task_description": "...",
  "status": "in_progress",
  "hours_consumed": 8,
  "user_assigned": 2,
  "start_date": "2024-01-15",
  "end_date": "2024-01-20"
}

// User Response
{
  "id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "role": "ADMIN"
}
```

---

## 🎨 UI/UX Features

### Components
1. **Layout** - Sidebar + main content area
2. **Forms** - Create project, task, user with validation
3. **Tables** - Projects, users with role badges
4. **Status Badges** - Visual indicators (pending, in_progress, etc.)
5. **Loading States** - Loading indicators on async operations
6. **Error Messages** - User-friendly error displays

### Styling
- CSS-only (no external frameworks)
- Responsive design (mobile-friendly)
- Color scheme using CSS custom properties
- Smooth transitions and hover effects
- Form validation feedback

### Pages Styling
- Login: Full-width gradient background
- Dashboard: Table-based layout
- Forms: Centered card design
- Project Detail: Grid-based layout

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- Backend API running on `http://localhost:8000`

### Installation
```bash
# Navigate to project
cd "Quiz 4"

# Install dependencies
npm install

# Start development server
npm run dev
```

Server runs on `http://localhost:3000`

### Build for Production
```bash
npm run build
```

Outputs optimized bundle to `dist/`

---

## 🔧 Configuration

### API Base URL
Edit `src/api/axiosConfig.ts`:
```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
```

Or set environment variable:
```
REACT_APP_API_URL=https://api.example.com
```

### JWT Token Names
If your backend uses different token field names, update:
- `src/redux/slices/authSlice.ts` - `loginUser` thunk
- `src/api/axiosConfig.ts` - Interceptors

---

## 📋 Type Definitions

All types defined in `src/types/index.ts`:

```typescript
// User
interface User {
  id: number
  first_name: string
  last_name: string
  username: string
  email: string
  role: "ADMIN" | "MANAGER" | "USER"
}

// Project
interface Project {
  id: number
  project_name: string
  project_description: string
  status: "pending" | "in_progress" | "completed" | "on_hold"
  hours_consumed: number
  start_date: string
  end_date: string
  tasks?: Task[]
}

// Task
interface Task {
  id: number
  task_name: string
  task_description: string
  status: "pending" | "in_progress" | "completed" | "on_hold"
  hours_consumed: number
  user_assigned: number
  start_date: string
  end_date: string
}

// Auth
interface LoginPayload {
  username: string
  password: string
}
```

---

## 🧪 Testing the RBAC

### Login Credentials (from backend)
```
ADMIN User:
  username: (from backend)
  password: (from backend)

MANAGER User:
  username: (from backend)
  password: (from backend)

USER:
  username: (from backend)
  password: (from backend)
```

### Test Cases
1. **Admin Access**
   - [ ] Can view all projects
   - [ ] Can create projects
   - [ ] Can access user management
   - [ ] Can create users
   - [ ] Can create tasks

2. **Manager Access**
   - [ ] Can view assigned projects only
   - [ ] Can create projects
   - [ ] Can create tasks (assign to USER only)
   - [ ] Cannot access user management
   - [ ] Cannot create users

3. **User Access**
   - [ ] Can view assigned projects only
   - [ ] Cannot create projects
   - [ ] Cannot create tasks
   - [ ] Cannot access user management

---

## 🐛 Error Handling

### Authentication Errors
- Invalid credentials → Show error message
- Token expired → Auto-refresh or logout
- Network error → Retry with user notification

### Form Validation
- Required fields marked with *
- Email format validation
- Date range validation (start ≤ end)
- User selection required

### Loading States
- Show loading spinner during API calls
- Disable submit buttons while loading
- Show loading messages on pages

---

## 📝 Development Notes

### Redux Patterns Used
- `createAsyncThunk` for API calls
- `extraReducers` for async action handling
- Typed hooks for component usage
- Persistent localStorage for auth

### Component Patterns
- Functional components with hooks
- useEffect for side effects
- Custom useAppDispatch/useAppSelector hooks
- Controlled form inputs

### Styling Approach
- Global styles in App.css
- BEM-like class naming
- CSS custom properties for theming
- Mobile-first responsive design

---

## 🔄 Common Workflows

### Add New Page
1. Create component in `src/pages/`
2. Add async thunks if needed in Redux slices
3. Add route in `App.tsx` with `<ProtectedRoute>`
4. Update sidebar in `Layout.tsx` if needed

### Add New Redux Slice
1. Create slice in `src/redux/slices/`
2. Define interfaces in `src/types/index.ts`
3. Import in `src/redux/store.ts`
4. Add to store configuration
5. Use `useAppDispatch` and `useAppSelector` in components

### Modify API Endpoints
1. Update endpoint URL in thunk
2. Adjust response type in type definitions
3. Update component to handle new data shape

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| `src/api/axiosConfig.ts` | HTTP client + JWT handling |
| `src/redux/store.ts` | Redux store setup |
| `src/redux/hooks.ts` | Typed Redux hooks |
| `src/redux/slices/*.ts` | Redux state slices |
| `src/routes/ProtectedRoute.tsx` | Route guard component |
| `src/types/index.ts` | TypeScript interfaces |
| `src/App.tsx` | Route configuration |
| `src/components/Layout.tsx` | Main layout |
| `index.html` | HTML entry point |
| `vite.config.ts` | Vite configuration |
| `tsconfig.json` | TypeScript configuration |

---

## 🎓 Learning Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React Router Docs](https://reactrouter.com/)
- [Axios Docs](https://axios-http.com/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [React Hooks Docs](https://react.dev/reference/react)

---

## ✨ Future Enhancements

Potential additions to extend this project:
- [ ] Task editing and deletion
- [ ] Project filtering and search
- [ ] Advanced date filtering
- [ ] User profile management
- [ ] Permission system refinement
- [ ] Notification system
- [ ] Real-time updates with WebSocket
- [ ] File attachments for projects/tasks
- [ ] Team collaboration features
- [ ] Analytics and reporting

---

## 📞 Support

For issues or questions:
1. Check the API endpoint responses
2. Verify Redux state in Redux DevTools
3. Check browser console for errors
4. Verify role-based permissions in route guards

---

**Project created: February 5, 2026**  
**Stack: React + Redux Toolkit + TypeScript + Vite**  
**Status: ✅ Production Ready**
