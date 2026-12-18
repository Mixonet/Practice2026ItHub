import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { BASE_URL } from '../../utils/constants'

export const fetchCategories = createAsyncThunk('categories/fetchCategories', async () => {
  const response = await fetch(`${BASE_URL}/categories/all`)
  return response.json()
})

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.list = action.payload
        state.status = 'ready'
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.status = 'error'
      })
  },
})

export default categoriesSlice.reducer