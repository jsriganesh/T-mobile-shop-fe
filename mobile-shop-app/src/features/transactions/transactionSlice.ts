import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Transaction {
  id: string;
  customerName: string;
  mobileNumber: string;
  deviceModel: string;
  verificationStatus: 'Pending' | 'Verified' | 'Rejected';
  createdAt: string;
}

interface TransactionState {
  transactions: Transaction[];
}

const initialState: TransactionState = {
  transactions: [
    {
      id: '1',
      customerName: 'Arun',
      mobileNumber: '9876543210',
      deviceModel: 'iPhone 14',
      verificationStatus: 'Pending',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      customerName: 'Kumar',
      mobileNumber: '9876501234',
      deviceModel: 'Samsung S23',
      verificationStatus: 'Verified',
      createdAt: new Date().toISOString(),
    },
  ],
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions.unshift(action.payload);
    },

    updateVerificationStatus: (
      state,
      action: PayloadAction<{
        id: string;
        status: Transaction['verificationStatus'];
      }>
    ) => {
      const transaction = state.transactions.find(
        item => item.id === action.payload.id
      );

      if (transaction) {
        transaction.verificationStatus = action.payload.status;
      }
    },
  },
});

export const {
  addTransaction,
  updateVerificationStatus,
} = transactionSlice.actions;

export default transactionSlice.reducer;