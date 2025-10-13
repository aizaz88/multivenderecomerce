import { createReducer } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  orders: [], // ✅ always initialize
  error: null,
  success: false,
};

export const orderReducer = createReducer(initialState, (builder) => {
  builder
    ////////////////////////////////////////////
    // Get All order user
    .addCase("getAllOrdersUserRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("getAllOrdersUserSuccess", (state, action) => {
      state.isLoading = false;
      state.orders = action.payload; // user-specific order
      state.success = true;
    })
    .addCase("getAllOrdersUserFail", (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.success = false;
    })

    // Get All Shop order
    .addCase("getAllOrdersShopRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("getAllOrdersShopSuccess", (state, action) => {
      state.isLoading = false;
      state.orders = action.payload; // user-specific order
      state.success = true;
    })
    .addCase("getAllOrdersShopFail", (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.success = false;
    })
    //all orders for admin state
    .addCase("adminAllOrdersRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("adminAllOrdersSuccess", (state, action) => {
      state.isLoading = false;
      state.adminOrders = action.payload; // All orders in DB for admin
    })
    .addCase("adminAllOrdersFail", (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    })

    ///////////////////////////////////////
    .addCase("clearError", (state) => {
      state.error = null;
    });
});
