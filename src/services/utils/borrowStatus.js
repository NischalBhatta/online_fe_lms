import { isOverdue } from "./date";

//Display only: the server enforces the real limit (see borrowController MAX_ACTIVE_BORROWS)
export const MAX_ACTIVE_BORROWS = 3;

//one borrow record -> its status badge (overdue is worked out now, never stored).
//Shared by BorrowHistoryTable and the profile stats.
export const getBorrowStatus = (borrow) => {
  if (borrow.isReturned) return { label: "Returned", bg: "secondary" };
  if (isOverdue(borrow)) return { label: "Overdue", bg: "danger" };
  return { label: "Borrowed", bg: "primary" };
};
