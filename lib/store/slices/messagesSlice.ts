import { createEntityAdapter, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import type { ContactMessage, MessageStatus, RequestStatus } from "@/lib/admin-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

const adapter = createEntityAdapter<ContactMessage, string>({ selectId: (m) => m._id });

type Filters = { status: MessageStatus | ""; search: string; page: number };

type MessagesState = ReturnType<typeof adapter.getInitialState> & {
  filters: Filters;
  total: number;
  totalPages: number;
  status: RequestStatus;
  error: string | null;
  loadedFor: string | null;
  current: { id: string | null; data: ContactMessage | null; status: RequestStatus; error: string | null };
  /** Unsaved status/note edits for the open message. */
  draft: { status: MessageStatus; note: string };
  saveStatus: RequestStatus;
  deleteStatus: RequestStatus;
};

const initialState: MessagesState = adapter.getInitialState({
  filters: { status: "", search: "", page: 1 } as Filters,
  total: 0,
  totalPages: 1,
  status: "idle" as RequestStatus,
  error: null,
  loadedFor: null,
  current: { id: null, data: null, status: "idle" as RequestStatus, error: null },
  draft: { status: "Yeni" as MessageStatus, note: "" },
  saveStatus: "idle" as RequestStatus,
  deleteStatus: "idle" as RequestStatus,
});

const key = (f: Filters) => JSON.stringify(f);

export const fetchMessages = createAppAsyncThunk(
  "messages/fetch",
  async (_: void, { getState, rejectWithValue }) => {
    const { filters } = getState().messages;
    const { data } = await callAction(api.getMessages(filters), rejectWithValue);
    return { ...data, key: key(filters) };
  },
  {
    condition: (_, { getState }) => {
      const s = getState().messages;
      return s.status !== "loading" && s.loadedFor !== key(s.filters);
    },
  },
);

/** Opening a message marks it as read on the server ("Yeni" → "Okundu"). */
export const fetchMessage = createAppAsyncThunk(
  "messages/fetchOne",
  async (id: string, { rejectWithValue }) => callAction(api.getMessage(id), rejectWithValue),
  {
    condition: (id, { getState }) => {
      const { current } = getState().messages;
      return !(current.id === id && (current.status === "loading" || current.status === "succeeded"));
    },
  },
);

/** Saves the draft (status + note) of the open message. */
export const updateMessage = createAppAsyncThunk(
  "messages/update",
  async (_: void, { getState, rejectWithValue }) => {
    const { current, draft } = getState().messages;
    if (!current.id) return rejectWithValue("Talep seçili değil.");
    return callAction(api.updateMessage(current.id, draft), rejectWithValue);
  },
  { condition: (_, { getState }) => getState().messages.saveStatus !== "loading" },
);

export const deleteMessage = createAppAsyncThunk(
  "messages/delete",
  async (id: string, { rejectWithValue }) => callAction(api.deleteMessage(id), rejectWithValue),
  { condition: (_, { getState }) => getState().messages.deleteStatus !== "loading" },
);

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    filtersChanged(state, action: PayloadAction<Partial<Filters>>) {
      // Changing status/search goes back to page 1 unless a page is given
      state.filters = { ...state.filters, page: 1, ...action.payload };
    },
    draftChanged(state, action: PayloadAction<Partial<MessagesState["draft"]>>) {
      state.draft = { ...state.draft, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        const { messages, total, totalPages, key: k } = action.payload;
        state.status = "succeeded";
        state.loadedFor = k;
        state.total = total;
        state.totalPages = totalPages;
        adapter.setAll(state, messages);
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Talepler alınamadı.";
      })
      .addCase(fetchMessage.pending, (state, action) => {
        state.current = { id: action.meta.arg, data: null, status: "loading", error: null };
      })
      .addCase(fetchMessage.fulfilled, (state, action) => {
        state.current.status = "succeeded";
        state.current.data = action.payload.data;
        state.draft = { status: action.payload.data.status, note: action.payload.data.note ?? "" };
        adapter.upsertOne(state, action.payload.data); // keep the list row in sync (read status)
      })
      .addCase(fetchMessage.rejected, (state, action) => {
        state.current.status = "failed";
        state.current.error = action.payload ?? "Talep bulunamadı.";
      })
      .addCase(updateMessage.pending, (state) => {
        state.saveStatus = "loading";
      })
      .addCase(updateMessage.fulfilled, (state, action) => {
        state.saveStatus = "succeeded";
        state.current.data = action.payload.data;
        state.draft = { status: action.payload.data.status, note: action.payload.data.note ?? "" };
        adapter.upsertOne(state, action.payload.data);
        state.loadedFor = null; // status filters may change
      })
      .addCase(updateMessage.rejected, (state) => {
        state.saveStatus = "failed";
      })
      .addCase(deleteMessage.pending, (state) => {
        state.deleteStatus = "loading";
      })
      .addCase(deleteMessage.fulfilled, (state, action) => {
        state.deleteStatus = "succeeded";
        adapter.removeOne(state, action.meta.arg);
        state.total = Math.max(0, state.total - 1);
        state.current = { id: null, data: null, status: "idle", error: null };
        state.loadedFor = null;
      })
      .addCase(deleteMessage.rejected, (state) => {
        state.deleteStatus = "failed";
      });
  },
  selectors: {
    selectMessagesState: (state) => state,
  },
});

export const messagesActions = messagesSlice.actions;
export const { selectMessagesState } = messagesSlice.selectors;
export const messagesSelectors = adapter.getSelectors();
export default messagesSlice;
