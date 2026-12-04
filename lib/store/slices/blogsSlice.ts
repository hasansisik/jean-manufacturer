import { createEntityAdapter, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import type { AdminBlogRow, RequestStatus } from "@/lib/admin-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";
import { saveBlog } from "@/lib/store/slices/blogEditorSlice";

export type BlogStatusFilter = "" | "published" | "draft";

const adapter = createEntityAdapter<AdminBlogRow>();

type BlogsState = ReturnType<typeof adapter.getInitialState> & {
  filters: { status: BlogStatusFilter; search: string };
  status: RequestStatus;
  error: string | null;
  /** Filters of the last completed fetch — a refetch only happens when they change. */
  loadedFor: string | null;
  pendingIds: string[]; // rows with a publish/delete request in flight
};

const initialState: BlogsState = adapter.getInitialState({
  filters: { status: "" as BlogStatusFilter, search: "" },
  status: "idle" as RequestStatus,
  error: null,
  loadedFor: null,
  pendingIds: [],
});

const filtersKey = (f: BlogsState["filters"]) => JSON.stringify(f);

/** Loads the list for the current filters. Skips the request if it is already loaded or in flight. */
export const fetchBlogs = createAppAsyncThunk(
  "blogs/fetch",
  async (_: void, { getState, rejectWithValue }) => {
    const { filters } = getState().blogs;
    const { data } = await callAction(api.getBlogs(filters), rejectWithValue);
    return { rows: data, key: filtersKey(filters) };
  },
  {
    condition: (_, { getState }) => {
      const s = getState().blogs;
      return s.status !== "loading" && s.loadedFor !== filtersKey(s.filters);
    },
  },
);

export const setBlogPublished = createAppAsyncThunk(
  "blogs/setPublished",
  async ({ id, isPublished }: { id: string; isPublished: boolean }, { rejectWithValue }) =>
    callAction(api.setBlogPublished(id, isPublished), rejectWithValue),
  { condition: ({ id }, { getState }) => !getState().blogs.pendingIds.includes(id) },
);

export const deleteBlog = createAppAsyncThunk(
  "blogs/delete",
  async (id: string, { rejectWithValue }) => callAction(api.deleteBlog(id), rejectWithValue),
  { condition: (id, { getState }) => !getState().blogs.pendingIds.includes(id) },
);

const blogsSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    filtersChanged(state, action: PayloadAction<Partial<BlogsState["filters"]>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    /** Marks the list outdated (e.g. after the editor saved a post). */
    invalidated(state) {
      state.loadedFor = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.loadedFor = action.payload.key;
        adapter.setAll(state, action.payload.rows);
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Yazılar alınamadı.";
      })
      .addCase(setBlogPublished.pending, (state, action) => {
        state.pendingIds.push(action.meta.arg.id);
      })
      .addCase(setBlogPublished.fulfilled, (state, action) => {
        const { id, isPublished, publishedAt } = action.payload.data;
        state.pendingIds = state.pendingIds.filter((x) => x !== id);
        adapter.updateOne(state, { id, changes: { isPublished, publishedAt, updatedAt: new Date().toISOString() } });
        // A status filter may no longer match this row
        if (state.filters.status) adapter.removeOne(state, id);
      })
      .addCase(setBlogPublished.rejected, (state, action) => {
        state.pendingIds = state.pendingIds.filter((x) => x !== action.meta.arg.id);
      })
      .addCase(deleteBlog.pending, (state, action) => {
        state.pendingIds.push(action.meta.arg);
      })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.pendingIds = state.pendingIds.filter((x) => x !== action.meta.arg);
        adapter.removeOne(state, action.meta.arg);
      })
      .addCase(deleteBlog.rejected, (state, action) => {
        state.pendingIds = state.pendingIds.filter((x) => x !== action.meta.arg);
      })
      // The editor saved a post → the list is outdated; it reloads once when shown again
      .addCase(saveBlog.fulfilled, (state) => {
        state.loadedFor = null;
      });
  },
  selectors: {
    selectBlogsState: (state) => state,
  },
});

export const blogsActions = blogsSlice.actions;
export const { selectBlogsState } = blogsSlice.selectors;
export const blogsSelectors = adapter.getSelectors();
export default blogsSlice;
