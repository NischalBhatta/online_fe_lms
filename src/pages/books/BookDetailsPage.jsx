import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Col,
  Container,
  Row,
  Spinner,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useParams } from "react-router-dom";
import { fetchSingleBookAction } from "@features/book/bookAction";
import { fetchBookReviewsAction } from "@features/review/reviewAction";
import BorrowActions from "@components/borrow/BorrowActions";
import StarRating from "@components/review/StarRating";
import RateBook from "@components/review/RateBook";
import ReviewList from "@components/review/ReviewList";
import { getBookImageSrc, showPlaceholder } from "@services/utils/imageUrl";

//one "label: value" row, skipped when the value is empty
const DetailRow = ({ label, value }) =>
  value ? (
    <tr>
      <th className="pe-4 py-1 text-muted fw-normal">{label}</th>
      <td className="py-1">{value}</td>
    </tr>
  ) : null;

//Public: full details of one book, chosen by the :_id in the URL (/book/:_id)
const BookDetailsPage = () => {
  const { _id } = useParams();
  const dispatch = useDispatch();
  const { selectedBook: book } = useSelector((state) => state.bookInfo);
  const { user } = useSelector((state) => state.userInfo);
  const { bookReviews, isLoading: reviewsLoading } = useSelector(
    (state) => state.reviewInfo,
  );
  const { hash } = useLocation();

  //which _id the last finished request was for; if it isn't the current URL's _id, we're still loading
  const [loadedId, setLoadedId] = useState(null);
  const isLoading = loadedId !== _id;

  useEffect(() => {
    let active = true; //ignore a slow response after the user has moved to another book
    dispatch(fetchSingleBookAction(_id)).then(
      () => active && setLoadedId(_id),
    );
    return () => {
      active = false;
    };
  }, [_id, dispatch]);

  //approved reviews of this book (the action clears the previous book's first)
  useEffect(() => {
    dispatch(fetchBookReviewsAction(_id));
  }, [_id, dispatch]);

  //"Rate" links point to /book/:_id#rate: scroll there once the page has rendered
  useEffect(() => {
    if (!isLoading && hash === "#rate") {
      document.getElementById("rate")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isLoading, hash]);

  //the backend returns inactive books too, so hide them from everyone but admins
  const isAdmin = user?.role === "admin";
  const isVisible =
    book?._id === _id && (book.status === "active" || isAdmin);

  const backLink = (
    <Link to="/" className="d-inline-block mb-3">
      &larr; Back to all books
    </Link>
  );

  if (isLoading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!isVisible) {
    return (
      <Container className="py-4">
        {backLink}
        <Alert variant="warning">Sorry, we couldn&apos;t find that book.</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {backLink}
      <Row className="g-4">
        <Col md={4} className="text-center">
          <img
            src={getBookImageSrc(book.imgUrl)}
            onError={showPlaceholder}
            alt={`Cover of ${book.title}`}
            className="book-cover-lg"
          />
        </Col>

        <Col md={8}>
          {book.status === "inactive" && (
            <Alert variant="secondary" className="py-2">
              This book is inactive: only admins can see it.
            </Alert>
          )}
          <div className="d-flex justify-content-between align-items-start gap-2">
            <h1 className="book-details-title">{book.title}</h1>
            {isAdmin && (
              <Link to={`/user/edit-book/${book._id}`}>
                <Button size="sm" variant="outline-secondary">
                  Edit book
                </Button>
              </Link>
            )}
          </div>
          <p className="lead text-muted mb-2">by {book.author}</p>

          {/* stored on the book by the backend, so no extra request */}
          <div className="mb-3 d-flex align-items-center gap-2">
            {book.reviewCount > 0 ? (
              <>
                <StarRating value={book.averageRating} />
                <span className="text-muted">
                  {book.averageRating} ({book.reviewCount}{" "}
                  {book.reviewCount === 1 ? "review" : "reviews"})
                </span>
              </>
            ) : (
              <span className="text-muted">No ratings yet</span>
            )}
          </div>

          <Badge
            bg={book.available ? "success" : "secondary"}
            className="mb-3"
          >
            {book.available ? "Available to borrow" : "Currently borrowed"}
          </Badge>

          <table className="mb-4">
            <tbody>
              <DetailRow label="ISBN" value={book.isbn} />
              <DetailRow label="Published" value={book.year} />
              <DetailRow label="Genre" value={book.genre} />
            </tbody>
          </table>

          {book.description && (
            <>
              <h5>About this book</h5>
              <p className="book-description">{book.description}</p>
            </>
          )}

          <BorrowActions book={book} />

          <hr className="my-4" />
          <RateBook book={book} />

          <h5>Reviews</h5>
          <ReviewList reviews={bookReviews} isLoading={reviewsLoading} />
        </Col>
      </Row>
    </Container>
  );
};

export default BookDetailsPage;
