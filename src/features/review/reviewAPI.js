import { apiProcessor } from "@services/api";

const apiBaseUrl = import.meta.env.VITE_ROOT_API;
const reviewApiEP = apiBaseUrl + "/api/v1/reviews";

//Member: review a returned borrow. { borrowId, title, review, rating }
export const submitReviewAPI = (reviewObj) => {
  return apiProcessor({
    url: reviewApiEP,
    method: "post",
    payload: reviewObj,
    isPrivateCall: true,
    showToast: true,
  });
};

//Public: approved reviews of one book
export const fetchBookReviewsAPI = (bookId) => {
  return apiProcessor({
    url: `${reviewApiEP}/book/${bookId}`,
    method: "get",
  });
};

//Admin: every review (pending and approved)
export const fetchAdminReviewsAPI = () => {
  return apiProcessor({
    url: reviewApiEP + "/admin",
    method: "get",
    isPrivateCall: true,
  });
};

//Admin: approve (true) or hide (false)
export const updateReviewAPI = (_id, isApproved) => {
  return apiProcessor({
    url: `${reviewApiEP}/${_id}`,
    method: "patch",
    payload: { isApproved },
    isPrivateCall: true,
    showToast: true,
  });
};

export const deleteReviewAPI = (_id) => {
  return apiProcessor({
    url: `${reviewApiEP}/${_id}`,
    method: "delete",
    isPrivateCall: true,
    showToast: true,
  });
};
