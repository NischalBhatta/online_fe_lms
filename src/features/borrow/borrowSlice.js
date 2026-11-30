import { createSlice } from "@reduxjs/toolkit";
import { setUser } from "../user/userSlice";

const initialState = {
  borrows: [], //the logged-in user's borrow history (current and returned)
  isLoading: false,
};

const borrowSlice = createSlice({
  name: "borrow",
  initialState,
  reducers: {
    setBorrows: (state, action) => {
      state.borrows = action.payload;
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
  //logout and session expiry both dispatch setUser({}): forget this user's borrows
  //so the next person on this browser never sees them
  extraReducers: (builder) => {
    builder.addCase(setUser, (state, action) =>
      action.payload?._id ? state : initialState,
    );
  },
});

const { reducer, actions } = borrowSlice;
export const { setBorrows, setIsLoading } = actions;

export default reducer;
