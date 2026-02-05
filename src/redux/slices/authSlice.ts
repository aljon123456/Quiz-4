import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AuthState, LoginPayload, TokenResponse, Role } from "../../types";
import axiosInstance from "../../api/axiosConfig";

const initialState: AuthState = {
  access_token: localStorage.getItem("access_token"),
  refresh_token: localStorage.getItem("refresh_token"),
  role: (localStorage.getItem("role") as Role) || null,
  isLoading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem("access_token"),
};

// Async Thunk for Login
export const loginUser = createAsyncThunk<
  { access: string; refresh: string; role: Role },
  LoginPayload
>("auth/loginUser", async (credentials: LoginPayload, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post("/api/token/", credentials);
    const { access, refresh, role } = response.data;

    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
    localStorage.setItem("role", role);

    return { access, refresh, role };
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.detail || "Login failed"
    );
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.access_token = null;
      state.refresh_token = null;
      state.role = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("role");
    },
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.access_token = action.payload;
      localStorage.setItem("access_token", action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.access_token = action.payload.access;
        state.refresh_token = action.payload.refresh;
        state.role = action.payload.role;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, setAccessToken, clearError } = authSlice.actions;
export default authSlice.reducer;
