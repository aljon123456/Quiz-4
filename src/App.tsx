import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProjectDetail from "./pages/ProjectDetail";
import ProjectCreate from "./pages/ProjectCreate";
import TaskCreate from "./pages/TaskCreate";
import UserList from "./pages/UserList";
import UserCreate from "./pages/UserCreate";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <ProtectedRoute
                element={<Dashboard />}
                requiredRoles={["ADMIN", "MANAGER", "USER"]}
              />
            </Layout>
          }
        />

        <Route
          path="/project/:projectId"
          element={
            <Layout>
              <ProtectedRoute
                element={<ProjectDetail />}
                requiredRoles={["ADMIN", "MANAGER", "USER"]}
              />
            </Layout>
          }
        />

        <Route
          path="/project/create"
          element={
            <Layout>
              <ProtectedRoute
                element={<ProjectCreate />}
                requiredRoles={["ADMIN"]}
              />
            </Layout>
          }
        />

        <Route
          path="/project/:projectId/task/create"
          element={
            <Layout>
              <ProtectedRoute
                element={<TaskCreate />}
                requiredRoles={["ADMIN", "MANAGER"]}
              />
            </Layout>
          }
        />

        <Route
          path="/user"
          element={
            <Layout>
              <ProtectedRoute
                element={<UserList />}
                requiredRoles={["ADMIN"]}
              />
            </Layout>
          }
        />

        <Route
          path="/user/create"
          element={
            <Layout>
              <ProtectedRoute
                element={<UserCreate />}
                requiredRoles={["ADMIN"]}
              />
            </Layout>
          }
        />

        {/* Fallback */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
