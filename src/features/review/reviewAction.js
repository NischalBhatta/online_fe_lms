import { fetchMyBorrowsAction } from "../borrow/borrowAction";
import {
  deleteReviewAPI,
  fetchAdminReviewsAPI,
  fetchBookReviewsAPI,
  submitReviewAPI,
  updateReviewAPI,
} from "./reviewAPI";
import { setAdminReviews, setBookReviews, setIsLoading } from "./reviewSlice";

//public reviews of one book; cleared first so another book's reviews never flash
export const fetchBookReviewsAction = (bookId) => async (dispatch) => {
  dispatch(setBookReviews([]));
  dispatch(setIsLoading(true));
  const { status, payload } = await fetchBookReviewsAPI(bookId);
  status === "success" &&
    Array.isArray(payload) &&
    dispatch(setBookReviews(payload));
  dispatch(setIsLoading(false));
};

//A new review is pending, so the public list wouldn't change. What changes is the
//borrow (it now has a reviewId), so refetch my borrows: the form becomes
//"awaiting approval" and the history row becomes "Reviewed". Returns the status.
export const submitReviewAction = (reviewObj) => async (dispatch) => {
  const { status } = await submitReviewAPI(reviewObj);
  status === "success" && (await dispatch(fetchMyBorrowsAction()));
  return status;
};

export const fetchAdminReviewsAction = () => async (dispatch) => {
  const { status, payload } = await fetchAdminReviewsAPI();
  status === "success" &&
    Array.isArray(payload) &&
    dispatch(setAdminReviews(payload));
};

//admin moderation: refresh the list afterwards so the row moves tab
export const setReviewApprovalAction = (_id, isApproved) => async (dispatch) => {
  const { status } = await updateReviewAPI(_id, isApproved);
  status === "success" && (await dispatch(fetchAdminReviewsAction()));
  return status;
};

export const deleteReviewAction = (_id) => async (dispatch) => {
  const { status } = await deleteReviewAPI(_id);
  status === "success" && (await dispatch(fetchAdminReviewsAction()));
  return status;
};
