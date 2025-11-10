import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  shopId: null,
  shopName: "",
};

const shopSlice = createSlice({
  name: "shop",
  initialState,
  reducers: {
    setShop: (state, action) => {
      state.shopId = action.payload.shopId;
      state.shopName = action.payload.shopName;
    },
    clearShop: (state) => {
      state.shopId = null;
      state.shopName = "";
    },
  },
});

export const { setShop, clearShop } = shopSlice.actions;
export default shopSlice.reducer;
