import { createSlice } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import type { DashboardStats, RequestStatus } from "@/lib/admin-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

type StatsState = { data: DashboardStats | null; status: RequestStatus; error: string | null };

const initialState: StatsState = { data: null, status: "idle", error: null };

/** Refreshed each time the overview opens; never runs twice in parallel. */
export const fetchStats = createAppAsyncThunk(
  "stats/fetch",
  async (_: void, { rejectWithValue }) => callAction(api.getStats(), rejectWithValue),
  { condition: (_, { getState }) => getState().stats.status !== "loading" },
);

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload.data;
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "İstatistikler alınamadı.";
      });
  },
  selectors: {
    selectStats: (state) => state,
  },
});

export const { selectStats } = statsSlice.selectors;
export default statsSlice;
