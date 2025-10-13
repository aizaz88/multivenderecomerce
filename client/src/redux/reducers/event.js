import { createReducer } from "@reduxjs/toolkit";

const initialState = {
  isLoading: true,
  allEvents: [],
};

export const eventReducer = createReducer(initialState, (builder) => {
  builder
    .addCase("eventCreateRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("eventCreateSuccess", (state, action) => {
      state.isLoading = false;
      state.event = action.payload;
      state.success = true;
    })
    .addCase("eventCreateFail", (state, action) => {
      state.isLoading = false;
      state.event = action.payload;
      state.success = false;
    })
    ////////////////////////////////////////////
    //get all shop events (redux state)
    .addCase("getAllEventShopRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("getAllEventShopSuccess", (state, action) => {
      state.isLoading = false;
      state.events = action.payload;
      state.success = true;
    })
    .addCase("getAllEventShopFail", (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.success = false;
    })

    .addCase("getAllEventRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("getAllEventSuccess", (state, action) => {
      state.isLoading = false;
      state.allEvents = action.payload;
      state.success = true;
    })
    .addCase("getAllEventFail", (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.success = false;
    })

    //event delete redux state
    .addCase("deleteEventRequest", (state) => {
      state.isLoading = true;
    })
    .addCase("deleteEventSuccess", (state, action) => {
      state.isLoading = false;
      state.message = action.payload;
      state.success = true;
    })
    .addCase("deleteEventFail", (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.success = false;
    })
    ///////////////////////////////////////
    .addCase("clearError", (state) => {
      state.error = null;
    });
});
