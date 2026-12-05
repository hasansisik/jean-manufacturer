import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import type { RequestStatus } from "@/lib/admin-types";
import {
  rangeKey,
  type ActorList,
  type ActorsQuery,
  type AnalyticsOverview,
  type DateRangeQuery,
  type EventFilters,
  type EventList,
  type Realtime,
  type VisitorFilters,
  type VisitorList,
  type VisitorTimeline,
} from "@/lib/analytics-types";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

/**
 * Dashboard analytics. Every list remembers the request key it was loaded for
 * (range + filters); thunks skip a request whose key is already loading or
 * loaded, so effects can dispatch freely without request loops.
 */
type Remote<T> = { data: T | null; status: RequestStatus; error: string | null; key: string };
const remote = <T,>(): Remote<T> => ({ data: null, status: "idle", error: null, key: "" });

type AnalyticsState = {
  range: DateRangeQuery;
  overview: Remote<AnalyticsOverview>;
  /** Fixed last-7-days summary for the dashboard home. */
  summary: Remote<AnalyticsOverview>;
  realtime: Remote<Realtime>;
  visitorFilters: VisitorFilters;
  visitors: Remote<VisitorList>;
  eventFilters: EventFilters;
  events: Remote<EventList>;
  openVisitorId: string | null;
  timeline: Remote<VisitorTimeline>;
  actorsQuery: ActorsQuery | null;
  actors: Remote<ActorList>;
  settingStatus: RequestStatus;
};

const initialState: AnalyticsState = {
  range: { preset: "30d" },
  overview: remote(),
  summary: remote(),
  realtime: remote(),
  visitorFilters: { type: "human", page: 1, search: "", category: "" },
  visitors: remote(),
  eventFilters: { kind: "", page: 1, search: "" },
  events: remote(),
  openVisitorId: null,
  timeline: remote(),
  actorsQuery: null,
  actors: remote(),
  settingStatus: "idle",
};

/** Skip when the same request is loading or already loaded (unless forced). */
const shouldLoad = (slot: Remote<unknown>, key: string, force?: boolean) =>
  !(slot.status === "loading" && slot.key === key) && (force || slot.key !== key || slot.status === "failed" || slot.status === "idle");

const visitorsKey = (s: AnalyticsState) => `${rangeKey(s.range)}|${JSON.stringify(s.visitorFilters)}`;
const eventsKey = (s: AnalyticsState) => `${rangeKey(s.range)}|${JSON.stringify(s.eventFilters)}`;
const actorsKey = (s: AnalyticsState) => `${rangeKey(s.range)}|${JSON.stringify(s.actorsQuery)}`;

export const fetchOverview = createAppAsyncThunk(
  "analytics/overview",
  async (_: { force?: boolean } | void, { getState, rejectWithValue }) =>
    callAction(api.getAnalyticsOverview(getState().analytics.range), rejectWithValue),
  {
    condition: (arg, { getState }) => {
      const s = getState().analytics;
      return shouldLoad(s.overview, rangeKey(s.range), arg?.force);
    },
  },
);

const SUMMARY_RANGE: DateRangeQuery = { preset: "7d" };

/** Loaded each time the dashboard home opens; never twice in parallel. */
export const fetchSummary = createAppAsyncThunk(
  "analytics/summary",
  async (_: void, { rejectWithValue }) => callAction(api.getAnalyticsOverview(SUMMARY_RANGE), rejectWithValue),
  { condition: (_, { getState }) => getState().analytics.summary.status !== "loading" },
);

export const fetchRealtime = createAppAsyncThunk(
  "analytics/realtime",
  async (_: void, { rejectWithValue }) => callAction(api.getAnalyticsRealtime(), rejectWithValue),
  { condition: (_, { getState }) => getState().analytics.realtime.status !== "loading" },
);

export const fetchVisitors = createAppAsyncThunk(
  "analytics/visitors",
  async (_: { force?: boolean } | void, { getState, rejectWithValue }) => {
    const s = getState().analytics;
    return callAction(api.getAnalyticsVisitors(s.range, s.visitorFilters), rejectWithValue);
  },
  {
    condition: (arg, { getState }) => {
      const s = getState().analytics;
      return shouldLoad(s.visitors, visitorsKey(s), arg?.force);
    },
  },
);

export const fetchEvents = createAppAsyncThunk(
  "analytics/events",
  async (_: { force?: boolean } | void, { getState, rejectWithValue }) => {
    const s = getState().analytics;
    return callAction(api.getAnalyticsEvents(s.range, s.eventFilters), rejectWithValue);
  },
  {
    condition: (arg, { getState }) => {
      const s = getState().analytics;
      return shouldLoad(s.events, eventsKey(s), arg?.force);
    },
  },
);

export const fetchVisitorTimeline = createAppAsyncThunk(
  "analytics/timeline",
  async (visitorId: string, { rejectWithValue }) => callAction(api.getVisitorTimeline(visitorId), rejectWithValue),
  { condition: (visitorId, { getState }) => shouldLoad(getState().analytics.timeline, visitorId) },
);

export const fetchActors = createAppAsyncThunk(
  "analytics/actors",
  async (_: void, { getState, rejectWithValue }) => {
    const s = getState().analytics;
    return callAction(api.getAnalyticsActors(s.range, s.actorsQuery!), rejectWithValue);
  },
  {
    condition: (_, { getState }) => {
      const s = getState().analytics;
      return !!s.actorsQuery && shouldLoad(s.actors, actorsKey(s));
    },
  },
);

export const setTracking = createAppAsyncThunk(
  "analytics/setTracking",
  async (enabled: boolean, { rejectWithValue }) => callAction(api.setAnalyticsTracking(enabled), rejectWithValue),
  { condition: (_, { getState }) => getState().analytics.settingStatus !== "loading" },
);

export const clearAnalytics = createAppAsyncThunk(
  "analytics/clear",
  async (_: void, { rejectWithValue }) => callAction(api.clearAnalytics(), rejectWithValue),
  { condition: (_, { getState }) => getState().analytics.settingStatus !== "loading" },
);

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    rangeChanged(state, action: PayloadAction<DateRangeQuery>) {
      state.range = action.payload;
      state.visitorFilters.page = 1;
      state.eventFilters.page = 1;
    },
    visitorFiltersChanged(state, action: PayloadAction<Partial<VisitorFilters>>) {
      const resetPage = !("page" in action.payload);
      state.visitorFilters = { ...state.visitorFilters, ...action.payload, ...(resetPage ? { page: 1 } : {}) };
    },
    eventFiltersChanged(state, action: PayloadAction<Partial<EventFilters>>) {
      const resetPage = !("page" in action.payload);
      state.eventFilters = { ...state.eventFilters, ...action.payload, ...(resetPage ? { page: 1 } : {}) };
    },
    actorsOpened(state, action: PayloadAction<ActorsQuery>) {
      state.actorsQuery = action.payload;
    },
    actorsClosed(state) {
      state.actorsQuery = null;
    },
    visitorOpened(state, action: PayloadAction<string>) {
      state.openVisitorId = action.payload;
    },
    visitorClosed(state) {
      state.openVisitorId = null;
      state.timeline = remote();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOverview.pending, (state) => {
        state.overview.status = "loading";
        state.overview.error = null;
        state.overview.key = rangeKey(state.range);
      })
      .addCase(fetchOverview.fulfilled, (state, action) => {
        state.overview.status = "succeeded";
        state.overview.data = action.payload.data;
      })
      .addCase(fetchOverview.rejected, (state, action) => {
        state.overview.status = "failed";
        state.overview.error = action.payload ?? "Analitik verileri alınamadı.";
      })

      .addCase(fetchSummary.pending, (state) => {
        state.summary.status = "loading";
        state.summary.error = null;
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.summary.status = "succeeded";
        state.summary.data = action.payload.data;
      })
      .addCase(fetchSummary.rejected, (state, action) => {
        state.summary.status = "failed";
        state.summary.error = action.payload ?? "Analitik özeti alınamadı.";
      })

      .addCase(fetchRealtime.pending, (state) => {
        state.realtime.status = "loading";
      })
      .addCase(fetchRealtime.fulfilled, (state, action) => {
        state.realtime.status = "succeeded";
        state.realtime.data = action.payload.data;
      })
      .addCase(fetchRealtime.rejected, (state, action) => {
        state.realtime.status = "failed";
        state.realtime.error = action.payload ?? null;
      })

      .addCase(fetchVisitors.pending, (state) => {
        state.visitors.status = "loading";
        state.visitors.error = null;
        state.visitors.key = visitorsKey(state);
      })
      .addCase(fetchVisitors.fulfilled, (state, action) => {
        state.visitors.status = "succeeded";
        state.visitors.data = action.payload.data;
      })
      .addCase(fetchVisitors.rejected, (state, action) => {
        state.visitors.status = "failed";
        state.visitors.error = action.payload ?? "Ziyaretçiler alınamadı.";
      })

      .addCase(fetchEvents.pending, (state) => {
        state.events.status = "loading";
        state.events.error = null;
        state.events.key = eventsKey(state);
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.events.status = "succeeded";
        state.events.data = action.payload.data;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.events.status = "failed";
        state.events.error = action.payload ?? "Etkinlikler alınamadı.";
      })

      .addCase(fetchVisitorTimeline.pending, (state, action) => {
        state.timeline = { data: null, status: "loading", error: null, key: action.meta.arg };
      })
      .addCase(fetchVisitorTimeline.fulfilled, (state, action) => {
        if (state.timeline.key !== action.meta.arg) return;
        state.timeline.status = "succeeded";
        state.timeline.data = action.payload.data;
      })
      .addCase(fetchVisitorTimeline.rejected, (state, action) => {
        if (state.timeline.key !== action.meta.arg) return;
        state.timeline.status = "failed";
        state.timeline.error = action.payload ?? "Ziyaretçi geçmişi alınamadı.";
      })

      .addCase(fetchActors.pending, (state) => {
        state.actors = { data: null, status: "loading", error: null, key: actorsKey(state) };
      })
      .addCase(fetchActors.fulfilled, (state, action) => {
        state.actors.status = "succeeded";
        state.actors.data = action.payload.data;
      })
      .addCase(fetchActors.rejected, (state, action) => {
        state.actors.status = "failed";
        state.actors.error = action.payload ?? "Liste alınamadı.";
      })

      .addCase(setTracking.pending, (state) => {
        state.settingStatus = "loading";
      })
      .addCase(setTracking.fulfilled, (state, action) => {
        state.settingStatus = "succeeded";
        if (state.overview.data) state.overview.data.trackingEnabled = action.payload.data;
      })
      .addCase(setTracking.rejected, (state) => {
        state.settingStatus = "failed";
      })
      .addCase(clearAnalytics.pending, (state) => {
        state.settingStatus = "loading";
      })
      .addCase(clearAnalytics.fulfilled, (state) => {
        // Everything is reloaded on the next render
        return { ...initialState, range: state.range, settingStatus: "succeeded" };
      })
      .addCase(clearAnalytics.rejected, (state) => {
        state.settingStatus = "failed";
      });
  },
  selectors: {
    selectRange: (s) => s.range,
    selectOverview: (s) => s.overview,
    selectSummary: (s) => s.summary,
    selectRealtime: (s) => s.realtime,
    selectVisitorFilters: (s) => s.visitorFilters,
    selectVisitors: (s) => s.visitors,
    selectEventFilters: (s) => s.eventFilters,
    selectEvents: (s) => s.events,
    selectOpenVisitorId: (s) => s.openVisitorId,
    selectTimeline: (s) => s.timeline,
    selectActorsQuery: (s) => s.actorsQuery,
    selectActors: (s) => s.actors,
    selectSettingStatus: (s) => s.settingStatus,
  },
});

export const analyticsActions = analyticsSlice.actions;
export const {
  selectRange,
  selectOverview,
  selectSummary,
  selectRealtime,
  selectVisitorFilters,
  selectVisitors,
  selectEventFilters,
  selectEvents,
  selectOpenVisitorId,
  selectTimeline,
  selectActorsQuery,
  selectActors,
  selectSettingStatus,
} = analyticsSlice.selectors;
export default analyticsSlice;
