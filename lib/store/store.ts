import { combineSlices, configureStore, type UnknownAction } from "@reduxjs/toolkit";
import uiSlice from "@/lib/store/slices/uiSlice";
import contactSlice from "@/lib/store/slices/contactSlice";
import aiSummarySlice from "@/lib/store/slices/aiSummarySlice";
import authSlice, { logout } from "@/lib/store/slices/authSlice";
import statsSlice from "@/lib/store/slices/statsSlice";
import blogsSlice from "@/lib/store/slices/blogsSlice";
import blogEditorSlice from "@/lib/store/slices/blogEditorSlice";
import categoriesSlice from "@/lib/store/slices/categoriesSlice";
import categoryEditorSlice from "@/lib/store/slices/categoryEditorSlice";
import messagesSlice from "@/lib/store/slices/messagesSlice";
import analyticsSlice from "@/lib/store/slices/analyticsSlice";

/**
 * All client state lives here and changes only through actions + reducers.
 * Data comes from thunks that call Server Actions — the admin token stays in an
 * httpOnly cookie and the browser never talks to the API directly.
 */
const slices = combineSlices(
  uiSlice,
  contactSlice,
  aiSummarySlice,
  authSlice,
  statsSlice,
  blogsSlice,
  blogEditorSlice,
  categoriesSlice,
  categoryEditorSlice,
  messagesSlice,
  analyticsSlice,
);

export type RootState = ReturnType<typeof slices>;

/** Logging out wipes every slice so no admin data stays in memory. */
const rootReducer = (state: RootState | undefined, action: UnknownAction): RootState =>
  slices(logout.fulfilled.match(action) ? undefined : state, action);

/** Creates a new store. Called once per request on the server and once in the browser. */
export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    devTools: process.env.NODE_ENV !== "production",
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
