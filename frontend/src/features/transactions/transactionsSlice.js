import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as api from '../../api/transactionsApi'

export const getTransactions = createAsyncThunk('tx/get', async (params) => {
  const data = await api.fetchTransactions(params)
  return data
})
export const addTransaction = createAsyncThunk('tx/add', async (payload) => {
  const data = await api.createTransaction(payload)
  return data
})
export const removeTransaction = createAsyncThunk('tx/remove', async (id) => {
  await api.deleteTransaction(id)
  return { id }
})

const slice = createSlice({
  name: 'transactions',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getTransactions.pending, (s)=> { s.loading = true; s.error = null; })
      .addCase(getTransactions.fulfilled, (s, a)=> { s.loading = false; s.items = a.payload; })
      .addCase(getTransactions.rejected, (s, a)=> { s.loading = false; s.error = a.error.message; })
      .addCase(addTransaction.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(removeTransaction.fulfilled, (s, a) => { s.items = s.items.filter(i => i._id !== a.payload.id) })
  }
})

export default slice.reducer
