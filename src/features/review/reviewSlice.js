import { createSlice } from "@reduxjs/toolkit";
import { setUser } from "../user/userSlice";

const initialState = {
  bookReviews: [], //approved reviews of the book being viewed (public)
  adminReviews: [], //every review, for moderation (admin)
  isLoading: false,
};

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {
    setBookReviews: (state, action) => {
      state.bookReviews = action.payload;
    },
    setAdminReviews: (state, action) => {
      state.adminReviews = action.payload;
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
  //logout and session expiry both dispatch setUser({}): forget the admin's review list
  extraReducers: (builder) => {
    builder.addCase(setUser, (state, action) =>
      action.payload?._id ? state : initialState,
    );
  },
});

const { reducer, actions } = reviewSlice;
export const { setBookReviews, setAdminReviews, setIsLoading } = actions;

export default reducer;
