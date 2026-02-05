import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { ProjectState, Project, ProjectCreatePayload } from "../../types";
import axiosInstance from "../../api/axiosConfig";

const initialState: ProjectState = {
  projects: [],
  projectDetail: null,
  isLoading: false,
  error: null,
};

// Fetch all projects
export const fetchProjects = createAsyncThunk<Project[]>(
  "project/fetchProjects",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/api/v1/projects");
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to fetch projects"
      );
    }
  }
);

// Fetch single project detail
export const fetchProjectDetail = createAsyncThunk<Project, number>(
  "project/fetchProjectDetail",
  async (projectId: number, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/api/v1/projects/${projectId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to fetch project detail"
      );
    }
  }
);

// Create project
export const createProject = createAsyncThunk<Project, ProjectCreatePayload>(
  "project/createProject",
  async (payload: ProjectCreatePayload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/api/v1/projects/create/",
        payload
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to create project"
      );
    }
  }
);

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    clearProjectDetail: (state) => {
      state.projectDetail = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Projects
      .addCase(fetchProjects.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Project Detail
      .addCase(fetchProjectDetail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProjectDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projectDetail = action.payload;
      })
      .addCase(fetchProjectDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Project
      .addCase(createProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projects.push(action.payload);
      })
      .addCase(createProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearProjectDetail, clearError } = projectSlice.actions;
export default projectSlice.reducer;
