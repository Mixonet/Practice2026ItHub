import { createSlice } from '@reduxjs/toolkit'

const savedCart = localStorage.getItem('cart')

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: savedCart ? JSON.parse(savedCart) : [] },
  reducers: {
    addToCart: (state, action) => {
      const { product, count = 1 } = action.payload
      const item = state.items.find((el) => el.id === product.id)
      if (item) {
        item.count += count
      } else {
        state.items.push({ ...product, count })
      }
    },
    changeCount: (state, action) => {
      const { id, delta } = action.payload
      const item = state.items.find((el) => el.id === id)
      if (!item) return
      item.count += delta
      if (item.count < 1) {
        state.items = state.items.filter((el) => el.id !== id)
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((el) => el.id !== action.payload)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addToCart, changeCount, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer