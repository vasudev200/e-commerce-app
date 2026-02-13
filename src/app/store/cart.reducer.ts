import { createReducer, on } from '@ngrx/store';
import * as CartActions from './cart.actions';

export interface CartState {
  items: CartActions.CartItem[];
  totalItems: number;
  totalPrice: number;
}

export const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0
};

export const cartReducer = createReducer(
  initialState,
  on(CartActions.addToCart, (state, { product }) => {
    const existingItem = state.items.find(item => item.id === product.id);
    let updatedItems;

    if (existingItem) {
      updatedItems = state.items.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedItems = [...state.items, { ...product, quantity: 1 }];
    }

    return {
      ...state,
      items: updatedItems,
      totalItems: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
  }),

  on(CartActions.removeFromCart, (state, { productId }) => {
    const updatedItems = state.items.filter(item => item.id !== productId);
    return {
      ...state,
      items: updatedItems,
      totalItems: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
  }),

  on(CartActions.updateQuantity, (state, { productId, quantity }) => {
    const updatedItems = state.items.map(item =>
      item.id === productId ? { ...item, quantity } : item
    ).filter(item => item.quantity > 0);

    return {
      ...state,
      items: updatedItems,
      totalItems: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
  }),

  on(CartActions.clearCart, () => initialState)
);
