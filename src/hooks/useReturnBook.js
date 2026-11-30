import { useState } from "react";
import { useDispatch } from "react-redux";
import { returnBookAction } from "@features/borrow/borrowAction";

//Return-button behaviour shared by the pages that show BorrowHistoryTable.
//pendingId is the _id of the borrow being returned, so only that row is disabled.
const useReturnBook = () => {
  const dispatch = useDispatch();
  const [pendingId, setPendingId] = useState(null);

  const handleOnReturn = async (borrow) => {
    if (pendingId === borrow._id) return;
    if (!window.confirm(`Return "${borrow.bookTitle}"?`)) return;

    setPendingId(borrow._id);
    //shows the toast and refetches my borrows, so the table updates itself
    await dispatch(returnBookAction(borrow._id, borrow.bookId));
    setPendingId(null);
  };

  return { pendingId, handleOnReturn };
};

export default useReturnBook;
