import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      id: Date.now(),
      ...orderData,
      date: new Date().toLocaleDateString(),
    };
  }
);

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    items: [],
    status: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items.push(action.payload);
      })
      .addCase(placeOrder.rejected, (state) => {
        state.status = "failed";
        state.error = "Unable to place order";
      });
  },
});

export const selectOrders = (state) => state.orders.items;

export default orderSlice.reducer;