import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  mobileMenuOpen: boolean;
  announcementDismissed: boolean;
  scrolled: boolean;
}

const initialState: UiState = {
  mobileMenuOpen: false,
  announcementDismissed: false,
  scrolled: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    dismissAnnouncement(state) {
      state.announcementDismissed = true;
    },
    setScrolled(state, action: PayloadAction<boolean>) {
      state.scrolled = action.payload;
    },
  },
});

export const { setMobileMenuOpen, toggleMobileMenu, dismissAnnouncement, setScrolled } = uiSlice.actions;
export default uiSlice.reducer;
