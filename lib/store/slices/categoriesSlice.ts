import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import type { AdminCategoryRow, RequestStatus } from "@/lib/admin-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";
import { saveCategory } from "@/lib/store/slices/categoryEditorSlice";
import { saveBlog } from "@/lib/store/slices/blogEditorSlice";
import { deleteBlog } from "@/lib/store/slices/blogsSlice";

const adapter = createEntityAdapter<AdminCategoryRow>({
  sortComparer: (a, b) => a.order - b.order || a.name.localeCompare(b.name),
});

type CategoriesState = ReturnType<typeof adapter.getInitialState> & {
  status: RequestStatus;
  error: string | null;
  pendingIds: string[];
};

const initialState: CategoriesState = adapter.getInitialState({
  status: "idle" as RequestStatus,
  error: null,
  pendingIds: [],
});

/** Loads once; reloads only after the list was invalidated (e.g. a category was saved). */
export const fetchCategories = createAppAsyncThunk(
  "categories/fetch",
  async (_: void, { rejectWithValue }) => callAction(api.getCategories(), rejectWithValue),
  { condition: (_, { getState }) => getState().categories.status === "idle" },
);

export const deleteCategory = createAppAsyncThunk(
  "categories/delete",
  async (id: string, { rejectWithValue }) => callAction(api.deleteCategory(id), rejectWithValue),
  { condition: (id, { getState }) => !getState().categories.pendingIds.includes(id) },
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    invalidated(state) {
      state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = "succeeded";
        adapter.setAll(state, action.payload.data);
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Kategoriler alınamadı.";
      })
      .addCase(deleteCategory.pending, (state, action) => {
        state.pendingIds.push(action.meta.arg);
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.pendingIds = state.pendingIds.filter((x) => x !== action.meta.arg);
        adapter.removeOne(state, action.meta.arg);
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.pendingIds = state.pendingIds.filter((x) => x !== action.meta.arg);
      })
      // Names or post counts changed → reload once when the list is shown again
      .addCase(saveCategory.fulfilled, (state) => {
        state.status = "idle";
      })
      .addCase(saveBlog.fulfilled, (state) => {
        state.status = "idle";
      })
      .addCase(deleteBlog.fulfilled, (state) => {
        state.status = "idle";
      });
  },
  selectors: {
    selectCategoriesState: (state) => state,
  },
});

export const categoriesActions = categoriesSlice.actions;
export const { selectCategoriesState } = categoriesSlice.selectors;
export const categoriesSelectors = adapter.getSelectors();
export default categoriesSlice;
