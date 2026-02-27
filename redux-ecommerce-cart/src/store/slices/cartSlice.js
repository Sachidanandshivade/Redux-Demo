import { createSlice } from '@reduxjs/toolkit';

// Sample initial cart items (optional - can start empty)
const initialState = {
  items: [],
  total: 0,
  isOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      
      // Recalculate total
      state.total = state.items.reduce((total, item) => 
        total + (item.price * item.quantity), 0
      );
    },
    
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.total = state.items.reduce((total, item) => 
        total + (item.price * item.quantity), 0
      );
    },
    
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      
      if (item && quantity > 0) {
        item.quantity = quantity;
        state.total = state.items.reduce((total, item) => 
          total + (item.price * item.quantity), 0
        );
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
    
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  toggleCart 
} = cartSlice.actions;

export default cartSlice.reducer;