import { createSlice } from '@reduxjs/toolkit';
import { Books } from './bookList';

const initialState = {
  bookList: Books,
};

export const bookSlice = createSlice({
  name: 'Books',
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.bookList.push(action.payload);
    },
  },
});

export const { addBook } = bookSlice.actions;
export default bookSlice.reducer;
