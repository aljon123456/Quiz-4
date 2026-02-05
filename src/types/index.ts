// Auth Types
export interface AuthState {
  access_token: string | null;
  refresh_token: string | null;
  role: Role | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export type Role = "ADMIN" | "MANAGER" | "USER";

export interface LoginPayload {
  username: string;
  password: string;
}

export interface TokenResponse {
  access: string;
  refresh: string;
}

// User Types
export interface User {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  role: Role;
}

export interface UserCreatePayload {
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  role: Role;
  password: string;
}

export interface UserState {
  users: User[];
  isLoading: boolean;
  error: string | null;
}

// Project Types
export interface Project {
  id: number;
  project_name: string;
  project_description: string;
  status: "pending" | "in_progress" | "completed" | "on_hold";
  hours_consumed: number;
  start_date: string;
  end_date: string;
  user_assigned?: number[];
  tasks?: Task[];
}

export interface ProjectCreatePayload {
  project_name: string;
  project_description?: string;
  user_assigned?: number[];
  start_date: string;
  end_date: string;
}

export interface ProjectState {
  projects: Project[];
  projectDetail: Project | null;
  isLoading: boolean;
  error: string | null;
}

// Task Types
export interface Task {
  id: number;
  task_name: string;
  task_description: string;
  status: "pending" | "in_progress" | "completed" | "on_hold";
  hours_consumed: number;
  user_assigned: number;
  start_date: string;
  end_date: string;
  project_id: number;
}

export interface TaskCreatePayload {
  task_name: string;
  task_description?: string;
  user_assigned: number;
  start_date: string;
  end_date: string;
}

export interface TaskState {
  isLoading: boolean;
  error: string | null;
}
