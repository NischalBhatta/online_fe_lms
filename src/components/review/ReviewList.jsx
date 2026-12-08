import { Spinner } from "react-bootstrap";
import { formatDate } from "@services/utils/date";
import StarRating from "./StarRating";

//Presentational: the approved reviews it is given (public fields only: no ids or emails)
const ReviewList = ({ reviews = [], isLoading }) => {
  if (isLoading && !reviews.length) {
    return (
      <div className="text-center py-3">
        <Spinner animation="border" size="sm" variant="primary" />
      </div>
    );
  }

  if (!reviews.length) {
    return (
      <p className="text-muted">
        No reviews yet. Borrow it, return it and be the first to review it.
      </p>
    );
  }

  return (
    <ul className="list-unstyled">
      {reviews.map((review) => (
        <li key={review._id} className="border-bottom py-3">
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <StarRating value={review.rating} size={14} />
            <strong>{review.title}</strong>
          </div>
          {review.review && <p className="mb-1 mt-2">{review.review}</p>}
          <small className="text-muted">
            {review.userName} · {formatDate(review.createdAt)}
          </small>
        </li>
      ))}
    </ul>
  );
};

export default ReviewList;
