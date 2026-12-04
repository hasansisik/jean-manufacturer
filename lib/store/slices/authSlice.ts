import { createSlice } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import type { RequestStatus } from "@/lib/admin-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

type AuthState = {
  admin: api.AdminProfile | null;
  status: RequestStatus; // session check (/auth/me)
  loginStatus: RequestStatus;
  error: string | null;
};

const initialState: AuthState = { admin: null, status: "idle", loginStatus: "idle", error: null };

export const login = createAppAsyncThunk(
  "auth/login",
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) =>
    callAction(api.login(email, password), rejectWithValue),
  { condition: (_, { getState }) => getState().auth.loginStatus !== "loading" },
);

/** Verifies the session once per page load (an expired session redirects to /admin-login). */
export const fetchMe = createAppAsyncThunk(
  "auth/fetchMe",
  async (_: void, { rejectWithValue }) => callAction(api.getMe(), rejectWithValue),
  { condition: (_, { getState }) => getState().auth.status === "idle" },
);

/** Clears the session cookie. The root reducer resets every slice on success. */
export const logout = createAppAsyncThunk("auth/logout", async (_: void, { rejectWithValue }) =>
  callAction(api.logout(), rejectWithValue),
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loginStatus = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loginStatus = "succeeded";
        state.status = "succeeded";
        state.admin = action.payload.data;
      })
      .addCase(login.rejected, (state, action) => {
        state.loginStatus = "failed";
        state.error = action.payload ?? "Giriş yapılamadı.";
      })
      .addCase(fetchMe.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.admin = action.payload.data;
      })
      .addCase(fetchMe.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? null;
      });
  },
  selectors: {
    selectAuth: (state) => state,
  },
});

export const { selectAuth } = authSlice.selectors;
export default authSlice;
