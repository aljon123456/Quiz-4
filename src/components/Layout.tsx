import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { logout } from "../redux/slices/authSlice";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { role, isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>PM System</h2>
        </div>

        <div className="user-info">
          <p>Role: <strong>{role}</strong></p>
        </div>

        <ul className="nav-menu">
          <li>
            <button
              onClick={() => navigate("/dashboard")}
              className="nav-item"
            >
              Dashboard
            </button>
          </li>

          {role === "ADMIN" && (
            <>
              <li>
                <button onClick={() => navigate("/user")} className="nav-item">
                  Users
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/project/create")}
                  className="nav-item"
                >
                  Create Project
                </button>
              </li>
            </>
          )}
        </ul>

        <button onClick={handleLogout} className="btn btn-logout">
          Logout
        </button>
      </nav>

      <div className="main-content">{children}</div>
    </div>
  );
};

export default Layout;
