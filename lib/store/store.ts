import { combineSlices, configureStore } from "@reduxjs/toolkit";
import uiSlice from "@/lib/store/slices/uiSlice";
import blogEditorSlice from "@/lib/store/slices/blogEditorSlice";
import categoryEditorSlice from "@/lib/store/slices/categoryEditorSlice";

/**
 * Client-side state only. Server data (posts, messages, stats) is loaded in
 * Server Components and changed through Server Actions — the admin token lives
 * in an httpOnly cookie, so the browser never calls the API directly.
 */
const rootReducer = combineSlices(uiSlice, blogEditorSlice, categoryEditorSlice);

/** Creates a new store. Called once per request on the server and once in the browser. */
export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    devTools: process.env.NODE_ENV !== "production",
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
