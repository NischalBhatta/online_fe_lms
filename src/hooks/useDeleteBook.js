import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteBookAction } from "@features/book/bookAction";

//Delete-button behaviour shared by the Books page and the admin dashboard.
//deleteBookAction shows the toast (including the backend's "currently borrowed" refusal)
//and refetches the admin list. pendingId disables only the row being deleted.
const useDeleteBook = () => {
  const dispatch = useDispatch();
  const [pendingId, setPendingId] = useState(null);

  const handleOnDelete = async (book) => {
    if (pendingId === book._id) return;
    if (!window.confirm(`Delete "${book.title}"? This cannot be undone.`)) return;

    setPendingId(book._id);
    await dispatch(deleteBookAction(book._id));
    setPendingId(null);
  };

  return { pendingId, handleOnDelete };
};

export default useDeleteBook;
