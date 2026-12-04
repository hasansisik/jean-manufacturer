import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { locales, type Locale } from "@/i18n/config";
import type { AdminCategory } from "@/lib/admin-types";
import { slugify } from "@/components/admin/format";

type CategoryTranslation = { name?: string; description?: string };

/** Draft state of the category editor in the dashboard. */
export type CategoryEditorState = {
  id: string | null;
  slug: string;
  slugTouched: boolean;
  order: number;
  translations: Record<Locale, CategoryTranslation>;
  dirty: boolean;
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
};

const categoryEditorSlice = createSlice({
  name: "categoryEditor",
  initialState,
  reducers: {
    loaded(_state, action: PayloadAction<AdminCategory | undefined>) {
      const category = action.payload;
      return {
        ...initialState,
        id: category?._id ?? null,
        slug: category?.slug ?? "",
        slugTouched: Boolean(category),
        order: category?.order ?? 0,
        translations: {
          ...emptyTranslations(),
          ...(category?.translations as Record<Locale, CategoryTranslation> | undefined),
        },
      };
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
    saved(state) {
      state.dirty = false;
    },
  },
  selectors: {
    selectCategoryEditor: (state) => state,
  },
});

export const categoryEditorActions = categoryEditorSlice.actions;
export const { selectCategoryEditor } = categoryEditorSlice.selectors;
export default categoryEditorSlice;
