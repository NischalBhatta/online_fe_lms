import { refreshSelectedBookAction } from "../book/bookAction";
import {
  borrowBookAPI,
  fetchAllBorrowsAPI,
  fetchMyBorrowsAPI,
  returnBookAPI,
} from "./borrowAPI";
import { setAllBorrows, setBorrows, setIsLoading } from "./borrowSlice";

export const fetchMyBorrowsAction = () => async (dispatch) => {
  dispatch(setIsLoading(true));
  const { status, payload } = await fetchMyBorrowsAPI();
  status === "success" && Array.isArray(payload) && dispatch(setBorrows(payload));
  dispatch(setIsLoading(false));
};

//Admin dashboard: every borrow in the library
export const fetchAllBorrowsAction = () => async (dispatch) => {
  const { status, payload } = await fetchAllBorrowsAPI();
  status === "success" &&
    Array.isArray(payload) &&
    dispatch(setAllBorrows(payload));
};

//After a borrow/return we re-ask the server instead of editing state by hand,
//so the UI always matches the database. Both refetches finish before the action
//resolves, so the page never shows a half-updated mix (new borrows + old book).
//Both return the status for the page.
const refreshAfterChange = (dispatch, bookId) =>
  Promise.all([
    dispatch(fetchMyBorrowsAction()), //button becomes "Return" / "Borrow"
    dispatch(refreshSelectedBookAction(bookId)), //badge becomes "Borrowed" / "Available"
  ]);

export const borrowBookAction = (bookId) => async (dispatch) => {
  const { status } = await borrowBookAPI(bookId);
  status === "success" && (await refreshAfterChange(dispatch, bookId));
  return status;
};

export const returnBookAction = (borrowId, bookId) => async (dispatch) => {
  const { status } = await returnBookAPI(borrowId);
  status === "success" && (await refreshAfterChange(dispatch, bookId));
  return status;
};
