import { apiProcessor } from "@services/api";

const apiBaseUrl = import.meta.env.VITE_ROOT_API;
const borrowApiEP = apiBaseUrl + "/api/v1/borrow";

//All borrow routes need a logged-in user (isPrivateCall attaches the accessJWT).
//Borrow/return show a toast with the backend's message: that's the user's notification.

export const borrowBookAPI = (bookId) => {
  return apiProcessor({
    url: borrowApiEP,
    method: "post",
    payload: { bookId },
    isPrivateCall: true,
    showToast: true,
  });
};

//the logged-in user's own history, newest first
export const fetchMyBorrowsAPI = () => {
  return apiProcessor({
    url: borrowApiEP,
    method: "get",
    isPrivateCall: true,
  });
};

//Admin: every borrow in the library, with the borrower's name and email
export const fetchAllBorrowsAPI = () => {
  return apiProcessor({
    url: borrowApiEP + "/admin",
    method: "get",
    isPrivateCall: true,
  });
};

//borrowId is the borrow record's _id, not the book's
export const returnBookAPI = (borrowId) => {
  return apiProcessor({
    url: `${borrowApiEP}/${borrowId}/return`,
    method: "patch",
    isPrivateCall: true,
    showToast: true,
  });
};
