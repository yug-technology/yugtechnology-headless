import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
  blogQuery: string;
  blogCategory: string;
  blogPage: number;
}

const initialState: SearchState = {
  blogQuery: '',
  blogCategory: '',
  blogPage: 1,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setBlogQuery(state, action: PayloadAction<string>) {
      state.blogQuery = action.payload;
      state.blogPage = 1;
    },
    setBlogCategory(state, action: PayloadAction<string>) {
      state.blogCategory = action.payload;
      state.blogPage = 1;
    },
    setBlogPage(state, action: PayloadAction<number>) {
      state.blogPage = action.payload;
    },
    resetBlogSearch() {
      return initialState;
    },
  },
});

export const { setBlogQuery, setBlogCategory, setBlogPage, resetBlogSearch } = searchSlice.actions;
export default searchSlice.reducer;
