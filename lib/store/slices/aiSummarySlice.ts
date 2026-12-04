import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { recordSummary as recordSummaryAction } from "@/app/[lang]/blog/actions";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

/** "Summarize with AI" click counts per post slug (public blog). */
type AiSummaryState = { counts: Record<string, number> };

const initialState: AiSummaryState = { counts: {} };

export const recordSummary = createAppAsyncThunk("aiSummary/record", async (slug: string, { rejectWithValue }) =>
  callAction(recordSummaryAction(slug), rejectWithValue),
);

const aiSummarySlice = createSlice({
  name: "aiSummary",
  initialState,
  reducers: {
    /** Seeds the server-rendered count (only if not known yet). */
    countSeeded(state, action: PayloadAction<{ slug: string; count: number }>) {
      state.counts[action.payload.slug] ??= action.payload.count;
    },
  },
  extraReducers: (builder) => {
    builder
      // Optimistic: count the click immediately
      .addCase(recordSummary.pending, (state, action) => {
        state.counts[action.meta.arg] = (state.counts[action.meta.arg] ?? 0) + 1;
      })
      .addCase(recordSummary.fulfilled, (state, action) => {
        state.counts[action.meta.arg] = action.payload.data;
      });
  },
  selectors: {
    selectSummaryCount: (state, slug: string) => state.counts[slug],
  },
});

export const aiSummaryActions = aiSummarySlice.actions;
export const { selectSummaryCount } = aiSummarySlice.selectors;
export default aiSummarySlice;
