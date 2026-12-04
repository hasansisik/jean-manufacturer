import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import { locales, type Locale } from "@/i18n/config";
import type { AdminCategory, RequestStatus } from "@/lib/admin-types";
import { slugify } from "@/components/admin/format";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

type CategoryTranslation = { name?: string; description?: string };

/** Draft state of the category editor in the dashboard. */
export type CategoryEditorState = {
  id: string | null;
  slug: string;
  slugTouched: boolean;
  order: number;
  translations: Record<Locale, CategoryTranslation>;
  dirty: boolean;
  loadStatus: RequestStatus;
  saveStatus: RequestStatus;
  error: string | null;
};

const emptyTranslations = () =>
  Object.fromEntries(locales.map((l) => [l, {}])) as Record<Locale, CategoryTranslation>;

const initialState: CategoryEditorState = {
  id: null,
  slug: "",
  slugTouched: false,
  order: 0,
  translations: emptyTranslations(),
  dirty: false,
  loadStatus: "idle",
  saveStatus: "idle",
  error: null,
};

const fromCategory = (c: AdminCategory): Partial<CategoryEditorState> => ({
  id: c._id,
  slug: c.slug,
  slugTouched: true,
  order: c.order,
  translations: { ...emptyTranslations(), ...(c.translations as Record<Locale, CategoryTranslation>) },
  dirty: false,
});

export const loadCategory = createAppAsyncThunk(
  "categoryEditor/load",
  async (id: string, { rejectWithValue }) => callAction(api.getCategory(id), rejectWithValue),
  {
    condition: (id, { getState }) => {
      const s = getState().categoryEditor;
      return !(s.id === id && (s.loadStatus === "loading" || s.loadStatus === "succeeded"));
    },
  },
);

export const saveCategory = createAppAsyncThunk(
  "categoryEditor/save",
  async (_: void, { getState, rejectWithValue }) => {
    const s = getState().categoryEditor;
    if (!s.translations.en?.name?.trim()) return rejectWithValue("İngilizce (EN) kategori adı zorunludur.");
    if (!s.slug) return rejectWithValue("Slug zorunludur.");
    return callAction(
      api.saveCategory(s.id, { slug: s.slug, order: s.order, translations: s.translations }),
      rejectWithValue,
    );
  },
  { condition: (_, { getState }) => getState().categoryEditor.saveStatus !== "loading" },
);

const categoryEditorSlice = createSlice({
  name: "categoryEditor",
  initialState,
  reducers: {
    newDraft() {
      return { ...initialState, translations: emptyTranslations(), loadStatus: "succeeded" as RequestStatus };
    },
    translationChanged(
      state,
      action: PayloadAction<{ locale: Locale; field: keyof CategoryTranslation; value: string }>,
    ) {
      const { locale, field, value } = action.payload;
      state.translations[locale] = { ...state.translations[locale], [field]: value };
      if (locale === "en" && field === "name" && !state.slugTouched) state.slug = slugify(value);
      state.dirty = true;
    },
    slugChanged(state, action: PayloadAction<string>) {
      state.slug = slugify(action.payload);
      state.slugTouched = true;
      state.dirty = true;
    },
    orderChanged(state, action: PayloadAction<number>) {
      state.order = action.payload;
      state.dirty = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCategory.pending, (state, action) => {
        Object.assign(state, initialState, { id: action.meta.arg, loadStatus: "loading" });
      })
      .addCase(loadCategory.fulfilled, (state, action) => {
        Object.assign(state, fromCategory(action.payload.data), { loadStatus: "succeeded", error: null });
      })
      .addCase(loadCategory.rejected, (state, action) => {
        state.loadStatus = "failed";
        state.error = action.payload ?? "Kategori bulunamadı.";
      })
      .addCase(saveCategory.pending, (state) => {
        state.saveStatus = "loading";
      })
      .addCase(saveCategory.fulfilled, (state, action) => {
        Object.assign(state, fromCategory(action.payload.data), { saveStatus: "succeeded" });
      })
      .addCase(saveCategory.rejected, (state) => {
        state.saveStatus = "failed";
      });
  },
  selectors: {
    selectCategoryEditor: (state) => state,
  },
});

export const categoryEditorActions = categoryEditorSlice.actions;
export const { selectCategoryEditor } = categoryEditorSlice.selectors;
export default categoryEditorSlice;
