import { createSlice } from "@reduxjs/toolkit";
import { submitContact as submitContactAction, type ContactInput } from "@/app/[lang]/contact/actions";
import type { RequestStatus } from "@/lib/admin-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";
import { trackConversion } from "@/lib/analytics";

/** Public quote request form. */
type ContactState = { status: RequestStatus };

const initialState: ContactState = { status: "idle" };

export const submitContact = createAppAsyncThunk(
  "contact/submit",
  async (input: ContactInput, { rejectWithValue }) => {
    const result = await callAction(submitContactAction(input), rejectWithValue);
    trackConversion("contact_submit", input.product || undefined);
    return result;
  },
  { condition: (_, { getState }) => getState().contact.status !== "loading" },
);

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(submitContact.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(submitContact.rejected, (state) => {
        state.status = "failed";
      });
  },
  selectors: {
    selectContactStatus: (state) => state.status,
  },
});

export const contactActions = contactSlice.actions;
export const { selectContactStatus } = contactSlice.selectors;
export default contactSlice;
