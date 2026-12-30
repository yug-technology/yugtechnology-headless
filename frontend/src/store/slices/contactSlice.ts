import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface ContactState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
}

const initialState: ContactState = {
  status: 'idle',
  message: '',
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    setContactStatus(state, action: PayloadAction<ContactState>) {
      state.status = action.payload.status;
      state.message = action.payload.message;
    },
    resetContactStatus() {
      return initialState;
    },
  },
});

export const { setContactStatus, resetContactStatus } = contactSlice.actions;
export default contactSlice.reducer;
