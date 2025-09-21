// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./redux/userSlice";
import cartReducer from "./redux/cartSlice";

// Load persisted state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("reduxState");
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    console.warn("Could not load state, using defaults.", err);
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    localStorage.setItem("reduxState", JSON.stringify(state));
  } catch (err) {
    console.warn("Could not save state.", err);
  }
};

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
  },
  preloadedState: persistedState,
});

// Persist whenever store updates
store.subscribe(() => {
  saveState({
    user: store.getState().user,
    cart: store.getState().cart,
  });
});
