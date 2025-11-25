import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
  specs: Record<string, string>;
}

export interface CartState {
  items: CartItem[];
  totalPrice: number;
  totalQuantity: number;
}

const initialState: CartState = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          JSON.stringify(item.specs) === JSON.stringify(action.payload.specs)
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }

      state.totalQuantity += action.payload.quantity;
      state.totalPrice += action.payload.price * action.payload.quantity;
    },
    removeFromCart: (state, action: PayloadAction<{ productId: string; specs: Record<string, string> }>) => {
      const itemIndex = state.items.findIndex(
        (item) =>
          item.productId === action.payload.productId &&
          JSON.stringify(item.specs) === JSON.stringify(action.payload.specs)
      );

      if (itemIndex > -1) {
        const item = state.items[itemIndex];
        state.totalPrice -= item.price * item.quantity;
        state.totalQuantity -= item.quantity;
        state.items.splice(itemIndex, 1);
      }
    },
    updateCartItemQuantity: (
      state,
      action: PayloadAction<{ productId: string; specs: Record<string, string>; quantity: number }>
    ) => {
      const item = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          JSON.stringify(item.specs) === JSON.stringify(action.payload.specs)
      );

      if (item) {
        const quantityDiff = action.payload.quantity - item.quantity;
        state.totalPrice += item.price * quantityDiff;
        state.totalQuantity += quantityDiff;
        item.quantity = action.payload.quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    },
    loadCartFromStorage: (state, action: PayloadAction<CartState>) => {
      state.items = action.payload.items;
      state.totalPrice = action.payload.totalPrice;
      state.totalQuantity = action.payload.totalQuantity;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
  loadCartFromStorage,
} = cartSlice.actions;

export default cartSlice.reducer;
