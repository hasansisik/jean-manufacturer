import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { locales, type Locale } from "@/i18n/config";
import type { AdminBlog, Translation } from "@/lib/admin-types";
import { slugify } from "@/components/admin/format";

/** Draft state of the blog editor in the dashboard. */
export type BlogEditorState = {
  id: string | null;
  slug: string;
  slugTouched: boolean;
  category: string;
  cover: { url: string; publicId?: string } | null;
  isPublished: boolean;
  translations: Record<Locale, Translation>;
  preview: boolean;
  dirty: boolean;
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
  preview: false,
  dirty: false,
};

const blogEditorSlice = createSlice({
  name: "blogEditor",
  initialState,
  reducers: {
    /** Load an existing post (or reset for a new one). */
    loaded(_state, action: PayloadAction<{ blog?: AdminBlog; defaultCategory?: string }>) {
      const { blog, defaultCategory = "" } = action.payload;
      return {
        ...initialState,
        id: blog?._id ?? null,
        slug: blog?.slug ?? "",
        slugTouched: Boolean(blog),
        category: blog?.category ?? defaultCategory,
        cover: blog?.coverImage ?? null,
        isPublished: blog?.isPublished ?? false,
        translations: { ...emptyTranslations(), ...(blog?.translations as Record<Locale, Translation> | undefined) },
      };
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
    previewToggled(state, action: PayloadAction<boolean>) {
      state.preview = action.payload;
    },
    saved(state, action: PayloadAction<{ id: string }>) {
      state.id = action.payload.id;
      state.dirty = false;
    },
  },
  selectors: {
    selectBlogEditor: (state) => state,
  },
});

export const blogEditorActions = blogEditorSlice.actions;
export const { selectBlogEditor } = blogEditorSlice.selectors;
export default blogEditorSlice;
