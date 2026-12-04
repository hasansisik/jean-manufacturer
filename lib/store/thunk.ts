import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "@/lib/store/store";

/** createAsyncThunk pre-typed with our state, dispatch and string rejection value. */
export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: string;
}>();

type Result<T> = { ok: true; data: T; message?: string } | { ok: false; error: string };

/**
 * Runs a Server Action and maps its result to the thunk lifecycle:
 * ok → fulfilled with { data, message }, error → rejected with the message.
 */
export async function callAction<T>(
  promise: Promise<Result<T>>,
  rejectWithValue: (value: string) => unknown,
): Promise<{ data: T; message?: string }> {
  let result: Result<T>;
  try {
    result = await promise;
  } catch {
    throw rejectWithValue("Sunucuya ulaşılamadı. Bağlantınızı kontrol edin.");
  }
  if (!result.ok) throw rejectWithValue(result.error);
  return { data: result.data, message: result.message };
}
