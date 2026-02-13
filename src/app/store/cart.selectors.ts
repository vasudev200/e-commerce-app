import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from './cart.reducer';

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCartItems = createSelector(
  selectCartState,
  (state: CartState) => state.items
);

export const selectTotalItems = createSelector(
  selectCartState,
  (state: CartState) => state.totalItems
);

export const selectTotalPrice = createSelector(
  selectCartState,
  (state: CartState) => state.totalPrice
);
