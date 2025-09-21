import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
  },
  reducers: {
    signup: (state, action) => {
      state.users.push(action.payload);
      state.currentUser = action.payload;
    },
    login: (state, action) => {
      state.currentUser = state.users.find(u => u.email === action.payload.email);
    },
    logout: (state) => {
      state.currentUser = null;
    },
    addAddress: (state, action) => {
      if (!state.currentUser.addresses) state.currentUser.addresses = [];
      state.currentUser.addresses.push(action.payload);
    },
    updateAddress: (state, action) => {
      const { index, updatedAddress } = action.payload;
      if (state.currentUser && state.currentUser.addresses && state.currentUser.addresses[index]) {
        state.currentUser.addresses[index] = updatedAddress;
      }
    },
    deleteAddress: (state, action) => {
      const index = action.payload;
      if (state.currentUser && state.currentUser.addresses) {
        state.currentUser.addresses = state.currentUser.addresses.filter((_, i) => i !== index);
      }
    },
    updateProfile: (state, action) => {
      // action.payload = { name, email, phone, etc. }
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
        const userIndex = state.users.findIndex(u => u.email === state.currentUser.email);
        if (userIndex >= 0) {
          state.users[userIndex] = { ...state.users[userIndex], ...action.payload };
        }
      }
    },
    addOrder: (state, action) => {
      if (!state.currentUser.orders) state.currentUser.orders = [];
      state.currentUser.orders.push(action.payload);
    },
    returnOrder: (state, action) => {
      const { orderIndex } = action.payload;
      if (state.currentUser && state.currentUser.orders[orderIndex]) {
        state.currentUser.orders[orderIndex].status = "Returned";
      }
    },
  },
});

// ✅ Export all actions
export const {
  signup,
  login,
  logout,
  addAddress,
  updateAddress,
  deleteAddress,
  updateProfile, // <-- added
  addOrder,
  returnOrder,
} = userSlice.actions;

export default userSlice.reducer;
