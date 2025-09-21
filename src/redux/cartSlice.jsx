import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],    // cart items
    orders: [],   // orders
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...item, quantity: 1 });
    },
    increaseQuantity: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload);
      if (existing) existing.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload);
      if (existing && existing.quantity > 1) existing.quantity -= 1;
      else state.items = state.items.filter((i) => i.id !== action.payload);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
    addOrder: (state, action) => {
      const order = {
        items: state.items.map((i) => ({ ...i })),
        total: action.payload.total,
        shippingAddress: action.payload.shippingAddress,
        paymentMethod: action.payload.paymentMethod,
        status: "Placed",
        date: new Date().toISOString(),
      };
      state.orders.push(order);
      state.items = [];
    },
    returnOrder: (state, action) => {
      const index = action.payload;
      if (state.orders[index]) state.orders[index].status = "Returned";
    },
  },
});

// ✅ Export actions and reducer
export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  addOrder,
  returnOrder,
} = cartSlice.actions;

export default cartSlice.reducer;
