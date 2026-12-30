import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { wpApi } from '@/services/wpApi';
import uiReducer from './slices/uiSlice';
import portfolioFilterReducer from './slices/portfolioFilterSlice';
import searchReducer from './slices/searchSlice';
import contactReducer from './slices/contactSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      ui: uiReducer,
      portfolioFilter: portfolioFilterReducer,
      search: searchReducer,
      contact: contactReducer,
      [wpApi.reducerPath]: wpApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wpApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
