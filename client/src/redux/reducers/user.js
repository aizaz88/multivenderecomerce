import { createReducer } from "@reduxjs/toolkit";

const initialState = {
  loadig: true,
  isAuthenticated: false,
  users: [],
  user: null,
  error: null,
};

export const userReducer = createReducer(initialState, (builder) => {
  builder
    .addCase("LoadUserRequest", (state) => {
      state.loading = true;
    })
    .addCase("LoadUserSuccess", (state, action) => {
      state.isAuthenticated = true;
      state.loading = false;
      state.user = action.payload;
    })
    .addCase("LoadUserFail", (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    })

    //update user info
    .addCase("UpdateUserInfoRequest", (state) => {
      state.loading = true;
    })
    .addCase("UpdateUserInfoSuccess", (state, action) => {
      state.loading = false;
      state.user = action.payload;
    })
    .addCase("UpdateUserInfoFail", (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    //update user address
    .addCase("UpdateUserAddressRequest", (state) => {
      state.addressloading = true;
    })
    .addCase("UpdateUserAddressSuccess", (state, action) => {
      state.addressloading = false;
      state.successMessage = action.payload.successMessage;
      state.user = action.payload.user;
    })
    .addCase("UpdateUserAddressFail", (state, action) => {
      state.addressloading = false;
      state.error = action.payload;
    })
    //delete user address
    .addCase("deleteUserAddressRequest", (state) => {
      state.addressloading = true;
    })
    .addCase("deleteUserAddressSuccess", (state, action) => {
      state.addressloading = false;
      state.successMessage = action.payload.successMessage;
      state.user = action.payload.user;
    })
    .addCase("deleteUserAddressFail", (state, action) => {
      state.addressloading = false;
      state.error = action.payload;
    })

    .addCase("getAllUsersRequest", (state) => {
      state.usersLoading = true;
    })
    .addCase("getAllUsersSuccess", (state, action) => {
      state.usersLoading = false;
      state.users = action.payload; // ✅ users will now be an array
    })
    .addCase("getAllUsersFail", (state, action) => {
      state.usersLoading = false;
      state.error = action.payload;
    })
    //Logout
    .addCase("logoutUserRequest", (state) => {
      state.usersLoading = true;
    })
    .addCase("logoutUserSuccess", (state) => {
      state.usersLoading = false;
      state.user = null; // ✅ users will now be an array
      state.isAuthenticated = false;
    })
    .addCase("logoutUserFail", (state, action) => {
      state.usersLoading = false;
      state.error = action.payload;
    })

    //////////////////////////7
    .addCase("clearError", (state) => {
      state.error = null;
    })
    .addCase("clearMessage", (state) => {
      state.updateAddressSuccessMessage = null;
    });
});
