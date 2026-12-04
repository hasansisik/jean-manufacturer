import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/** Global UI state for the public site. */
type UiState = {
  mobileMenuOpen: boolean;
};

const initialState: UiState = {
  mobileMenuOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
  },
  selectors: {
    selectMobileMenuOpen: (state) => state.mobileMenuOpen,
  },
});

export const { toggleMobileMenu, setMobileMenuOpen } = uiSlice.actions;
export const { selectMobileMenuOpen } = uiSlice.selectors;
export default uiSlice;
