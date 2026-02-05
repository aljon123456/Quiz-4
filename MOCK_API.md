# 🧪 Mock API Test Credentials

Your frontend is now using **MOCK DATA** so you can see everything without a backend!

## ✅ Test Credentials

### Admin User
```
Username: admin
Password: admin123
Role: ADMIN
```

### Manager User
```
Username: manager
Password: manager123
Role: MANAGER
```

### Regular User
```
Username: john
Password: john123
Role: USER
```

---

## 📱 What You Can Test

### ✅ All 3 Users Have Access To:
- Dashboard (see projects)
- Project detail pages
- View tasks

### ✅ Admin-Only Features:
- Create Project button
- User Management (`/user`)
- Create User
- Create Task for any role

### ✅ Manager Features:
- Create projects
- Create tasks (assign to USER only)
- View all users (read-only)

### ✅ User Features:
- View assigned projects
- View assigned tasks
- Read-only access

---

## 🔄 How to Switch Back to Real API

Edit `src/api/axiosConfig.ts`:

```typescript
const USE_MOCK_API = false; // Change from true to false
```

Then restart the dev server:
```bash
npm run dev
```

---

## 📊 Mock Data Included

- **5 Users** (1 Admin, 2 Managers, 2 Users)
- **4 Projects** (various statuses)
- **3 Tasks** (assigned to different users)

---

## 🎯 Try This Flow

1. **Login as Admin**
   - See all 4 projects
   - Click "Create Project" button
   - Click project → create task
   - Go to Users → create user

2. **Logout & Login as Manager**
   - See assigned projects only
   - Can create tasks (USER only)
   - See users list but cannot create

3. **Logout & Login as User**
   - See assigned projects only
   - Cannot create anything
   - Read-only access

---

## ⚡ Mock API Features

- ✅ Instant responses (300ms delay for realism)
- ✅ Full CRUD operations
- ✅ Authentication working
- ✅ Token management
- ✅ Role-based filtering
- ✅ Data persistence (in memory)

---

## 🚨 Important

**Mock data is stored in memory** - Refreshing the page will reset data!

When ready to connect real backend:
1. Set `USE_MOCK_API = false`
2. Update API URL if needed
3. Restart dev server
4. Test with real endpoints

---

**Happy Testing!** 🎉
