import { configureStore } from '@reduxjs/toolkit';
import bookReducer from '../utils/storeSlice';

const store = configureStore({
  reducer: bookReducer,
})

export default store;
