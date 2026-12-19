import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  appName: "MockAPI Studio",
  version: "1.0.0",
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {},
});

export default appSlice.reducer