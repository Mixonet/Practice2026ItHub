import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { BASE_URL } from '../../utils/constants'

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await fetch(`${BASE_URL}/products/all`)
  return response.json()
})

const productsSlice = createSlice({
  name: 'products',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.list = action.payload
        state.status = 'ready'
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = 'error'
      })
  },
})

export default productsSlice.reducer