import { User, Project, Task } from "../types";

// Mock Users
export const mockUsers: User[] = [
  {
    id: 1,
    first_name: "Admin",
    last_name: "User",
    username: "admin",
    email: "admin@example.com",
    role: "ADMIN",
  },
  {
    id: 2,
    first_name: "Manager",
    last_name: "User",
    username: "manager",
    email: "manager@example.com",
    role: "MANAGER",
  },
  {
    id: 3,
    first_name: "John",
    last_name: "Doe",
    username: "johndoe",
    email: "john@example.com",
    role: "USER",
  },
  {
    id: 4,
    first_name: "Jane",
    last_name: "Smith",
    username: "janesmith",
    email: "jane@example.com",
    role: "USER",
  },
  {
    id: 5,
    first_name: "Bob",
    last_name: "Johnson",
    username: "bobjohnson",
    email: "bob@example.com",
    role: "MANAGER",
  },
];

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: 1,
    task_name: "Design UI Mockups",
    task_description: "Create high-fidelity mockups for all main pages",
    status: "in_progress",
    hours_consumed: 16,
    user_assigned: 3,
    start_date: "2024-01-15",
    end_date: "2024-01-25",
    project_id: 1,
  },
  {
    id: 2,
    task_name: "Backend API Setup",
    task_description: "Set up Django REST API with authentication",
    status: "in_progress",
    hours_consumed: 24,
    user_assigned: 4,
    start_date: "2024-01-10",
    end_date: "2024-01-30",
    project_id: 1,
  },
  {
    id: 3,
    task_name: "Database Schema",
    task_description: "Design and implement PostgreSQL schema",
    status: "completed",
    hours_consumed: 12,
    user_assigned: 3,
    start_date: "2024-01-05",
    end_date: "2024-01-15",
    project_id: 1,
  },
];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: 1,
    project_name: "Website Redesign",
    project_description:
      "Complete redesign of company website with modern UI/UX",
    status: "in_progress",
    hours_consumed: 52,
    start_date: "2024-01-05",
    end_date: "2024-02-28",
    user_assigned: [2, 3, 4],
    tasks: mockTasks,
  },
  {
    id: 2,
    project_name: "Mobile App Development",
    project_description: "Build React Native mobile app for iOS and Android",
    status: "pending",
    hours_consumed: 0,
    start_date: "2024-02-01",
    end_date: "2024-05-31",
    user_assigned: [2, 5],
    tasks: [],
  },
  {
    id: 3,
    project_name: "API Documentation",
    project_description: "Create comprehensive API documentation and guides",
    status: "completed",
    hours_consumed: 28,
    start_date: "2023-12-01",
    end_date: "2024-01-10",
    user_assigned: [3],
    tasks: [],
  },
  {
    id: 4,
    project_name: "Performance Optimization",
    project_description: "Optimize database queries and frontend performance",
    status: "in_progress",
    hours_consumed: 18,
    start_date: "2024-01-20",
    end_date: "2024-02-20",
    user_assigned: [4, 5],
    tasks: [],
  },
];

// Mock Authentication
export const mockAuthTokens = {
  admin: {
    access: "mock_admin_access_token_123456789",
    refresh: "mock_admin_refresh_token_987654321",
    role: "ADMIN" as const,
  },
  manager: {
    access: "mock_manager_access_token_abcdefgh",
    refresh: "mock_manager_refresh_token_ijklmnop",
    role: "MANAGER" as const,
  },
  user: {
    access: "mock_user_access_token_qrstuvwx",
    refresh: "mock_user_refresh_token_yzabcdef",
    role: "USER" as const,
  },
};

// Credentials for testing
export const mockCredentials = [
  {
    username: "admin",
    password: "admin123",
    role: "ADMIN" as const,
  },
  {
    username: "manager",
    password: "manager123",
    role: "MANAGER" as const,
  },
  {
    username: "john",
    password: "john123",
    role: "USER" as const,
  },
];
