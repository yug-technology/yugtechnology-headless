import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface PortfolioFilterState {
  category: string;
  technology: string;
  search: string;
  page: number;
}

const initialState: PortfolioFilterState = {
  category: '',
  technology: '',
  search: '',
  page: 1,
};

const portfolioFilterSlice = createSlice({
  name: 'portfolioFilter',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
      state.page = 1;
    },
    setTechnology(state, action: PayloadAction<string>) {
      state.technology = action.payload;
      state.page = 1;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    resetFilters() {
      return initialState;
    },
    hydrateFilters(_state, action: PayloadAction<Partial<PortfolioFilterState>>) {
      return {
        ...initialState,
        ...action.payload,
      };
    },
  },
});

export const { setCategory, setTechnology, setSearch, setPage, resetFilters, hydrateFilters } =
  portfolioFilterSlice.actions;
export default portfolioFilterSlice.reducer;
