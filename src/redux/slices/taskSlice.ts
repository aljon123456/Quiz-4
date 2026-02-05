import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { TaskState, TaskCreatePayload } from "../../types";
import axiosInstance from "../../api/axiosConfig";

const initialState: TaskState = {
  isLoading: false,
  error: null,
};

// Create task
export const createTask = createAsyncThunk<
  any,
  { projectId: number; payload: TaskCreatePayload }
>(
  "task/createTask",
  async (
    { projectId, payload }: { projectId: number; payload: TaskCreatePayload },
    { rejectWithValue }
  ) => {
    try {
      const response = await axiosInstance.post(
        `/api/v1/projects/${projectId}/task/create/`,
        payload
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to create task"
      );
    }
  }
);

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createTask.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = taskSlice.actions;
export default taskSlice.reducer;
