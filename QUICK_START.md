# 🚀 Quick Start Guide

## Project Setup Complete ✅

Your ClickUp-like Project Management System frontend is ready to use!

---

## 📦 What's Included

### ✅ Full Stack Implementation
- **React 18** - Modern UI library
- **Redux Toolkit** - State management
- **React Router v6** - Client-side routing  
- **Axios** - HTTP client with JWT
- **TypeScript** - Full type safety
- **Vite** - Lightning-fast bundler

### ✅ 7 Complete Pages
1. Login page with JWT auth
2. Dashboard with project listing
3. Project detail with tasks
4. Project creation form
5. Task creation form
6. User management list (ADMIN)
7. User creation form (ADMIN)

### ✅ RBAC Implementation
- Route-level protection
- UI-level access control
- Role-based form fields
- Dynamic user assignment

---

## 🚀 Running the Project

### Start Development Server
```bash
npm run dev
```
Opens on `http://localhost:3000`

### Build for Production
```bash
npm run build
```
Output: `dist/` folder

### Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure

```
src/
├── api/
│   └── axiosConfig.ts           ← JWT + Token refresh
├── redux/
│   ├── store.ts                 ← Redux store
│   ├── hooks.ts                 ← Typed hooks
│   └── slices/                  ← Auth, Project, Task, User
├── routes/
│   └── ProtectedRoute.tsx       ← Role guard
├── pages/                       ← 7 page components
├── components/
│   └── Layout.tsx               ← Sidebar + main layout
├── types/
│   └── index.ts                 ← All interfaces
├── App.tsx                      ← Routes
└── main.tsx                     ← Entry point
```

---

## 🔐 Authentication Setup

### Configure Backend URL
Edit `src/api/axiosConfig.ts`:
```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
```

### Expected API Responses

**Login Response:**
```json
{
  "access": "jwt_token_here",
  "refresh": "refresh_token_here", 
  "role": "ADMIN"
}
```

**Project Response:**
```json
{
  "id": 1,
  "project_name": "Website Redesign",
  "project_description": "Redesign main website",
  "status": "in_progress",
  "hours_consumed": 40,
  "start_date": "2024-01-15",
  "end_date": "2024-02-15",
  "tasks": [...]
}
```

---

## 🛡️ RBAC Features

### ADMIN Access
✅ View all projects  
✅ Create projects  
✅ Create tasks (assign to anyone)  
✅ Manage users  
✅ Access all features  

### MANAGER Access
✅ View assigned projects  
✅ Create projects  
✅ Create tasks (assign to USERs only)  
✗ Cannot manage users  

### USER Access
✅ View assigned projects  
✅ View assigned tasks  
✗ Cannot create projects  
✗ Cannot create tasks  

---

## 📋 API Endpoints (Required)

The frontend expects these endpoints:

```
POST   /api/token/                           → Login
POST   /api/token/refresh/                   → Refresh token
GET    /api/v1/projects                      → List projects
GET    /api/v1/projects/:id                  → Get project
POST   /api/v1/projects/create/              → Create project
POST   /api/v1/projects/:id/task/create/    → Create task
GET    /api/v1/users                         → List users
POST   /api/v1/users/create/                 → Create user
```

---

## 🧪 Testing Guide

### 1. Login
- Navigate to `http://localhost:3000`
- Should redirect to `/login`
- Enter credentials
- Should set tokens and redirect to `/dashboard`

### 2. Dashboard
- Should show projects based on role
- Click project to view details
- ADMIN: See "Create Project" button
- MANAGER/USER: See assigned projects only

### 3. Project Detail
- Shows all project information
- Lists all tasks
- ADMIN/MANAGER: See "Create Task" button

### 4. Create Task
- MANAGER: User dropdown shows only USERs
- ADMIN: User dropdown shows MANAGERs and USERs

### 5. User Management
- Only accessible to ADMIN role
- Table shows all users
- Can create new users with different roles

### 6. Logout
- Click logout in sidebar
- Should clear tokens
- Should redirect to `/login`

---

## 🔧 Troubleshooting

### "Cannot GET /login"
- Make sure dev server is running: `npm run dev`
- Check port 3000 is accessible

### "401 Unauthorized"
- Backend API may be down
- Check API URL in `src/api/axiosConfig.ts`
- Verify credentials in login

### "Token refresh failed"
- Check `/api/token/refresh/` endpoint exists
- Verify refresh token is being sent correctly

### "No projects showing"
- Check `/api/v1/projects` endpoint
- Verify role-based filtering on backend
- Check Redux DevTools for state

### Form not submitting
- Check browser console for errors
- Verify all required fields filled
- Check API endpoint URLs

---

## 📊 Redux DevTools

Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools-extension) to inspect:
- State tree
- Action history
- Time travel debugging

---

## 📚 Key Files

| File | Purpose |
|------|---------|
| `src/api/axiosConfig.ts` | HTTP client + JWT |
| `src/redux/store.ts` | Redux configuration |
| `src/redux/slices/authSlice.ts` | Auth state |
| `src/routes/ProtectedRoute.tsx` | Route guards |
| `src/App.tsx` | Route definitions |
| `src/pages/Login.tsx` | Login page |
| `src/components/Layout.tsx` | Main layout |
| `index.html` | HTML template |

---

## 🎯 Common Tasks

### Change API Base URL
```typescript
// src/api/axiosConfig.ts
const API_BASE_URL = "https://your-api.com";
```

### Add New Redux Slice
1. Create `src/redux/slices/yourSlice.ts`
2. Add to store in `src/redux/store.ts`
3. Use `useAppDispatch` and `useAppSelector` in components

### Add New Page
1. Create `src/pages/YourPage.tsx`
2. Add route in `src/App.tsx`
3. Wrap with `<ProtectedRoute>` if needed

### Change Styling
- Global styles: `src/App.css`
- Base styles: `src/index.css`
- Edit CSS custom properties for theming

---

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy dist/ folder
- Netlify: Drag & drop `dist/`
- Vercel: Connect GitHub repo
- AWS S3: Upload `dist/` contents
- GitHub Pages: Push to gh-pages branch

### Environment Variables
Create `.env.local`:
```
REACT_APP_API_URL=https://api.example.com
```

---

## 📖 Documentation Files

- **FRONTEND_GUIDE.md** - Complete technical documentation
- **IMPLEMENTATION_SUMMARY.md** - What's been built
- **README.md** - Project overview

---

## 💡 Tips

1. **Use Redux DevTools** to debug state issues
2. **Check browser console** for error messages
3. **Test each role** separately
4. **Verify API endpoints** match expected format
5. **Use TypeScript** for type safety

---

## ❓ Need Help?

1. Check **FRONTEND_GUIDE.md** for detailed info
2. Review **IMPLEMENTATION_SUMMARY.md** for structure
3. Look at component code for examples
4. Check **Console** for error messages
5. Verify backend API is running

---

## ✨ Ready to Go!

```bash
npm run dev
```

Your frontend is now running at **http://localhost:3000** 🎉

**Next Step**: Connect your backend API and test!

---

**Created**: February 5, 2026  
**Status**: ✅ Production Ready
