import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice.js";
import bookReducer from "../features/book/bookSlice.js";
import borrowReducer from "../features/borrow/borrowSlice.js";

export default configureStore({
  reducer: {
    userInfo: userReducer,
    bookInfo: bookReducer,
    borrowInfo: borrowReducer,
  },
});
