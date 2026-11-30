import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  borrowBookAction,
  fetchMyBorrowsAction,
  returnBookAction,
} from "@features/borrow/borrowAction";
import { LOAN_DAYS, addDays, formatDate, isOverdue } from "@services/utils/date";

//Borrow / return button for one book. Which button shows is derived on every render
//from the user, the book and my borrows, so it always matches the Redux data.
const BorrowActions = ({ book }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.userInfo);
  const { borrows } = useSelector((state) => state.borrowInfo);
  const [isPending, setIsPending] = useState(false); //blocks double clicks
  const isLoggedIn = Boolean(user?._id);

  //load my borrows so we know whether I already have this book
  useEffect(() => {
    isLoggedIn && dispatch(fetchMyBorrowsAction());
  }, [isLoggedIn, dispatch]);

  if (!isLoggedIn) {
    return (
      <Link to="/login">
        <Button variant="outline-primary">Log in to borrow</Button>
      </Link>
    );
  }

  const myBorrow = borrows.find(
    (borrow) => borrow.bookId === book._id && !borrow.isReturned,
  );

  //the toast (success or error) comes from apiProcessor; we only track pending
  const run = async (action) => {
    setIsPending(true);
    await dispatch(action);
    setIsPending(false);
  };

  const handleOnBorrow = () => {
    const due = formatDate(addDays(new Date(), LOAN_DAYS));
    window.confirm(`Borrow "${book.title}"? It will be due back on ${due}.`) &&
      run(borrowBookAction(book._id));
  };

  const handleOnReturn = () => {
    window.confirm(`Return "${book.title}"?`) &&
      run(returnBookAction(myBorrow._id, book._id));
  };

  //1. I have this book
  if (myBorrow) {
    const overdue = isOverdue(myBorrow);
    return (
      <div>
        <p className={overdue ? "text-danger fw-semibold mb-2" : "mb-2"}>
          {overdue ? "Overdue: this book was due back on " : "You have this book. Due back on "}
          {formatDate(myBorrow.dueDate)}
        </p>
        <Button variant="success" onClick={handleOnReturn} disabled={isPending}>
          {isPending ? "Returning..." : "Return this book"}
        </Button>
      </div>
    );
  }

  //2. inactive (only admins can see it): the backend would refuse the borrow
  if (book.status !== "active") {
    return (
      <Button variant="secondary" disabled>
        Not available to borrow
      </Button>
    );
  }

  //3. on the shelf
  if (book.available) {
    return (
      <div>
        <Button onClick={handleOnBorrow} disabled={isPending}>
          {isPending ? "Borrowing..." : "Borrow this book"}
        </Button>
        <div className="text-muted small mt-2">Loan period: {LOAN_DAYS} days</div>
      </div>
    );
  }

  //4. someone else has it (expectedAvailable is on the book, so no one else's borrow data is exposed)
  return (
    <div>
      <Button variant="secondary" disabled>
        Currently borrowed
      </Button>
      {book.expectedAvailable && (
        <div className="text-muted small mt-2">
          Expected back on {formatDate(book.expectedAvailable)}
        </div>
      )}
    </div>
  );
};

export default BorrowActions;
