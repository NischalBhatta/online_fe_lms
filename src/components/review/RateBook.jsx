import { useSelector } from "react-redux";
import ReviewForm from "./ReviewForm";

//"Rate this book" section. Which state shows is derived from my borrows of this book
//(already loaded by BorrowActions on the same page). After a submit the borrow gets a
//reviewId, borrows are refetched, and this switches to the thank-you message by itself.
const RateBook = ({ book }) => {
  const { user } = useSelector((state) => state.userInfo);
  const { borrows } = useSelector((state) => state.borrowInfo);

  if (!user?._id) return null; //the borrow button already says "Log in to borrow"

  //newest first (the API sorts them), so find() picks the latest borrow
  const myBorrows = borrows.filter((borrow) => borrow.bookId === book._id);
  const toReview = myBorrows.find(
    (borrow) => borrow.isReturned && !borrow.reviewId,
  );

  let content;
  if (toReview) {
    content = <ReviewForm borrowId={toReview._id} />;
  } else if (myBorrows.some((borrow) => borrow.isReturned)) {
    //we know a review exists (reviewId), not whether it's approved yet
    content = (
      <p className="text-muted">
        Thanks for reviewing this book. Reviews appear below once an admin
        approves them.
      </p>
    );
  } else if (myBorrows.length) {
    content = <p className="text-muted">Return this book to rate it.</p>;
  } else {
    content = (
      <p className="text-muted">Borrow and return this book to rate it.</p>
    );
  }

  return (
    <section id="rate" className="mb-4">
      <h5>Rate this book</h5>
      {content}
    </section>
  );
};

export default RateBook;
