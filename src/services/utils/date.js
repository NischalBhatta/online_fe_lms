//Display only: the server sets the real due date (see borrowController LOAN_DAYS)
export const LOAN_DAYS = 14;

//e.g. "11 Dec 2026" (same style as the backend's messages); "" for empty values
export const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

export const addDays = (date, days) =>
  new Date(new Date(date).getTime() + days * 24 * 60 * 60 * 1000);

//overdue is worked out when shown, never stored, so it can't go stale
export const isOverdue = (borrow) =>
  !borrow.isReturned && new Date(borrow.dueDate) < new Date();
