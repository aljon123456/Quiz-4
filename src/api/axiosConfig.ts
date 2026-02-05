import axios, { AxiosInstance } from "axios";
import store from "../redux/store";
import { logout } from "../redux/slices/authSlice";
import {
  mockAuthTokens,
  mockCredentials,
  mockProjects,
  mockUsers,
  mockTasks,
} from "./mockData";
import { User, Project, Task } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const USE_MOCK_API = true; // Set to false to use real API

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor - Attach JWT Token & Handle Mock API
axiosInstance.interceptors.request.use(
  (config) => {
    // Mock API: Handle login
    if (USE_MOCK_API && config.url === "/api/token/" && config.method === "post") {
      const data = config.data as { username: string; password: string };
      const cred = mockCredentials.find((c) => c.username === data.username);

      if (cred && data.password === cred.username + "123") {
        const tokens = mockAuthTokens[cred.role.toLowerCase() as keyof typeof mockAuthTokens];
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              ...config,
              adapter: async () => ({
                data: tokens,
                status: 200,
                statusText: "OK",
                headers: {},
                config,
                request: {},
              }),
            });
          }, 300);
        });
      } else {
        return Promise.reject(new Error("Invalid credentials"));
      }
    }

    const state = store.getState();
    const token = state.auth.access_token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor - Handle Token Expiration & Mock API
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Mock API: Intercept all mock requests
    if (USE_MOCK_API && error.config) {
      const url = error.config.url || "";

      // Get projects
      if (url === "/api/v1/projects" && error.config.method === "get") {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: mockProjects,
              status: 200,
              statusText: "OK",
              headers: {},
              config: error.config,
              request: {},
            });
          }, 300);
        });
      }

      // Get project detail
      if (
        url.includes("/api/v1/projects/") &&
        !url.includes("create") &&
        error.config.method === "get"
      ) {
        const projectId = parseInt(url.split("/").pop() || "0");
        const project = mockProjects.find((p) => p.id === projectId);
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: project || { error: "Not found" },
              status: project ? 200 : 404,
              statusText: project ? "OK" : "Not Found",
              headers: {},
              config: error.config,
              request: {},
            });
          }, 300);
        });
      }

      // Get users
      if (url === "/api/v1/users" && error.config.method === "get") {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: mockUsers,
              status: 200,
              statusText: "OK",
              headers: {},
              config: error.config,
              request: {},
            });
          }, 300);
        });
      }

      // Create project
      if (url === "/api/v1/projects/create/" && error.config.method === "post") {
        const newProject: Project = {
          id: Math.max(...mockProjects.map((p) => p.id)) + 1,
          ...error.config.data,
          tasks: [],
        };
        mockProjects.push(newProject);
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: newProject,
              status: 201,
              statusText: "Created",
              headers: {},
              config: error.config,
              request: {},
            });
          }, 300);
        });
      }

      // Create task
      if (url.includes("/api/v1/projects/") && url.includes("/task/create/")) {
        const newTask: Task = {
          id: Math.max(...mockTasks.map((t) => t.id), 0) + 1,
          ...error.config.data,
          project_id: parseInt(url.split("/")[4]),
        };
        mockTasks.push(newTask);
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: newTask,
              status: 201,
              statusText: "Created",
              headers: {},
              config: error.config,
              request: {},
            });
          }, 300);
        });
      }

      // Create user
      if (url === "/api/v1/users/create/" && error.config.method === "post") {
        const newUser: User = {
          id: Math.max(...mockUsers.map((u) => u.id)) + 1,
          ...error.config.data,
        };
        mockUsers.push(newUser);
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: newUser,
              status: 201,
              statusText: "Created",
              headers: {},
              config: error.config,
              request: {},
            });
          }, 300);
        });
      }
    }

    const state = store.getState();
    const refreshToken = state.auth.refresh_token;

    // If 401 and refresh token exists, try to refresh
    if (error.response?.status === 401 && refreshToken) {
      return axiosInstance
        .post("/api/token/refresh/", { refresh: refreshToken })
        .then((res) => {
          // Update store with new token
          const newAccessToken = res.data.access;
          store.dispatch({
            type: "auth/setAccessToken",
            payload: newAccessToken,
          });

          // Retry original request
          error.config.headers.Authorization = `Bearer ${newAccessToken}`;
          return axiosInstance(error.config);
        })
        .catch(() => {
          // Refresh failed, logout user
          store.dispatch(logout());
          window.location.href = "/login";
          return Promise.reject(error);
        });
    }

    // If still 401, logout
    if (error.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
