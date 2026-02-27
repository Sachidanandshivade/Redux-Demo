import { createSelector } from '@reduxjs/toolkit';

// Basic selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.total;
export const selectCartIsOpen = (state) => state.cart.isOpen;

// Memoized selectors
export const selectCartItemsCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((count, item) => count + item.quantity, 0)
);

// Parameterized selector
export const selectCartItemById = (productId) => 
  createSelector(
    [selectCartItems],
    (items) => items.find(item => item.id === productId)
  );