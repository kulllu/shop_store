import { createSlice } from "@reduxjs/toolkit";

const salesSlice = createSlice({
  name: "sales",
  initialState: [],
  reducers: {
    setSales: (state, action) => action.payload,
    addSale: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { setSales, addSale } = salesSlice.actions;
export default salesSlice.reducer;
