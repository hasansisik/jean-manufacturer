import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as api from "@/app/(admin)/actions";
import { locales, type Locale } from "@/i18n/config";
import type { AdminBlog, RequestStatus, Translation } from "@/lib/admin-types";
import { slugify } from "@/components/admin/format";
import { callAction, createAppAsyncThunk } from "@/lib/store/thunk";

/** Draft state of the blog editor in the dashboard. */
export type BlogEditorState = {
  id: string | null;
  slug: string;
  slugTouched: boolean;
  category: string;
  cover: { url: string; publicId?: string } | null;
  isPublished: boolean;
  translations: Record<Locale, Translation>;
  updatedAt: string | null;
  dirty: boolean;
  loadStatus: RequestStatus;
  saveStatus: RequestStatus;
  uploadStatus: RequestStatus;
  /** Image upload from inside the rich text content */
  inlineUploadStatus: RequestStatus;
  error: string | null;
};

const emptyTranslations = () => Object.fromEntries(locales.map((l) => [l, {}])) as Record<Locale, Translation>;

const initialState: BlogEditorState = {
  id: null,
  slug: "",
  slugTouched: false,
  category: "",
  cover: null,
  isPublished: false,
  translations: emptyTranslations(),
  updatedAt: null,
  dirty: false,
  loadStatus: "idle",
  saveStatus: "idle",
  uploadStatus: "idle",
  inlineUploadStatus: "idle",
  error: null,
};

/** Fills the draft from a saved post. */
const fromBlog = (blog: AdminBlog): Partial<BlogEditorState> => ({
  id: blog._id,
  slug: blog.slug,
  slugTouched: true,
  category: blog.category,
  cover: blog.coverImage,
  isPublished: blog.isPublished,
  translations: { ...emptyTranslations(), ...(blog.translations as Record<Locale, Translation>) },
  updatedAt: blog.updatedAt,
  dirty: false,
});

/** Loads a post for editing (skipped if that post is already loaded or loading). */
export const loadBlog = createAppAsyncThunk(
  "blogEditor/load",
  async (id: string, { rejectWithValue }) => callAction(api.getBlog(id), rejectWithValue),
  {
    condition: (id, { getState }) => {
      const s = getState().blogEditor;
      return !(s.id === id && (s.loadStatus === "loading" || s.loadStatus === "succeeded"));
    },
  },
);

/** Saves the current draft (create or update). */
export const saveBlog = createAppAsyncThunk(
  "blogEditor/save",
  async (_: void, { getState, rejectWithValue }) => {
    const s = getState().blogEditor;
    const en = s.translations.en;
    if (!en.title?.trim() || !en.excerpt?.trim() || !en.content?.trim()) {
      return rejectWithValue("İngilizce (EN) başlık, özet ve içerik zorunludur.");
    }
    if (!s.slug) return rejectWithValue("Slug zorunludur.");
    if (!s.category) return rejectWithValue("Kategori seçin.");
    if (!s.cover?.url) return rejectWithValue("Kapak görseli yükleyin.");

    return callAction(
      api.saveBlog(s.id, {
        slug: s.slug,
        category: s.category,
        coverImage: s.cover,
        isPublished: s.isPublished,
        translations: s.translations,
      }),
      rejectWithValue,
    );
  },
  { condition: (_, { getState }) => getState().blogEditor.saveStatus !== "loading" },
);

/** Uploads the cover image to Cloudinary. */
export const uploadCover = createAppAsyncThunk(
  "blogEditor/uploadCover",
  async (file: File, { rejectWithValue }) => {
    if (file.size > 8 * 1024 * 1024) return rejectWithValue("Görsel en fazla 8 MB olabilir.");
    const form = new FormData();
    form.append("image", file);
    return callAction(api.uploadImage(form), rejectWithValue);
  },
  { condition: (_, { getState }) => getState().blogEditor.uploadStatus !== "loading" },
);

/** Uploads an image placed inside the article body to Cloudinary; resolves with its URL. */
export const uploadContentImage = createAppAsyncThunk(
  "blogEditor/uploadContentImage",
  async (file: File, { rejectWithValue }) => {
    if (file.size > 8 * 1024 * 1024) return rejectWithValue("Görsel en fazla 8 MB olabilir.");
    const form = new FormData();
    form.append("image", file);
    return callAction(api.uploadImage(form), rejectWithValue);
  },
  { condition: (_, { getState }) => getState().blogEditor.inlineUploadStatus !== "loading" },
);

const blogEditorSlice = createSlice({
  name: "blogEditor",
  initialState,
  reducers: {
    /** Empty draft for a new post. */
    newDraft() {
      return { ...initialState, translations: emptyTranslations(), loadStatus: "succeeded" as RequestStatus };
    },
    /** Pre-selects the first category for a new post without marking the draft dirty. */
    defaultCategorySet(state, action: PayloadAction<string>) {
      if (!state.category) state.category = action.payload;
    },
    translationChanged(
      state,
      action: PayloadAction<{ locale: Locale; field: keyof Translation; value: string }>,
    ) {
      const { locale, field, value } = action.payload;
      state.translations[locale] = { ...state.translations[locale], [field]: value };
      // Slug follows the English title until the user edits it manually
      if (locale === "en" && field === "title" && !state.slugTouched) state.slug = slugify(value);
      state.dirty = true;
    },
    slugChanged(state, action: PayloadAction<string>) {
      state.slug = slugify(action.payload);
      state.slugTouched = true;
      state.dirty = true;
    },
    categoryChanged(state, action: PayloadAction<string>) {
      state.category = action.payload;
      state.dirty = true;
    },
    coverChanged(state, action: PayloadAction<BlogEditorState["cover"]>) {
      state.cover = action.payload;
      state.dirty = true;
    },
    publishedChanged(state, action: PayloadAction<boolean>) {
      state.isPublished = action.payload;
      state.dirty = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadBlog.pending, (state, action) => {
        Object.assign(state, initialState, { id: action.meta.arg, loadStatus: "loading" });
      })
      .addCase(loadBlog.fulfilled, (state, action) => {
        Object.assign(state, fromBlog(action.payload.data), { loadStatus: "succeeded", error: null });
      })
      .addCase(loadBlog.rejected, (state, action) => {
        state.loadStatus = "failed";
        state.error = action.payload ?? "Yazı bulunamadı.";
      })
      .addCase(saveBlog.pending, (state) => {
        state.saveStatus = "loading";
      })
      .addCase(saveBlog.fulfilled, (state, action) => {
        Object.assign(state, fromBlog(action.payload.data), { saveStatus: "succeeded", loadStatus: "succeeded" });
      })
      .addCase(saveBlog.rejected, (state) => {
        state.saveStatus = "failed";
      })
      .addCase(uploadCover.pending, (state) => {
        state.uploadStatus = "loading";
      })
      .addCase(uploadCover.fulfilled, (state, action) => {
        state.uploadStatus = "succeeded";
        state.cover = action.payload.data;
        state.dirty = true;
      })
      .addCase(uploadCover.rejected, (state) => {
        state.uploadStatus = "failed";
      })
      .addCase(uploadContentImage.pending, (state) => {
        state.inlineUploadStatus = "loading";
      })
      .addCase(uploadContentImage.fulfilled, (state) => {
        state.inlineUploadStatus = "succeeded";
      })
      .addCase(uploadContentImage.rejected, (state) => {
        state.inlineUploadStatus = "failed";
      });
  },
  selectors: {
    selectBlogEditor: (state) => state,
  },
});

export const blogEditorActions = blogEditorSlice.actions;
export const { selectBlogEditor } = blogEditorSlice.selectors;
export default blogEditorSlice;
