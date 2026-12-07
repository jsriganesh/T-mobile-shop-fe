import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TransactionState {
  selectedFooterOption: string;
}

const initialState: TransactionState = {
  selectedFooterOption: 'dashboard',
};

const footerSlice = createSlice({
  name: 'footerSlice',
  initialState,
  reducers: {
    setSelectedFooterValue: (state, action: PayloadAction<string>) => {
      state.selectedFooterOption = action.payload;
    },

    clearSelectedFooterValue: state => {
      state.selectedFooterOption = '';
    },
  },
});

export const { setSelectedFooterValue, clearSelectedFooterValue } =
footerSlice.actions;

export default footerSlice.reducer;