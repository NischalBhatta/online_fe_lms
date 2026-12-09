import { Badge, Button, Image, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { formatDate } from "@services/utils/date";
import { getBookImageSrc, showPlaceholder } from "@services/utils/imageUrl";
import StarRating from "./StarRating";

//Presentational: shows the reviews it is given and reports clicks.
//pendingId = _id of the review whose request is running (only that row is disabled).
const AdminReviewTable = ({
  reviews = [],
  pendingId,
  onApprove,
  onHide,
  onDelete,
  emptyMessage = "No reviews here.",
}) => {
  if (!reviews.length) {
    return <p className="text-center text-muted py-5">{emptyMessage}</p>;
  }

  return (
    <Table striped bordered hover responsive className="align-middle">
      <thead>
        <tr>
          <th>Book</th>
          <th>Review</th>
          <th>By</th>
          <th>Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {reviews.map((review) => {
          const book = review.bookId; //populated by the API: { _id, title, imgUrl }
          const isPending = pendingId === review._id;

          return (
            <tr key={review._id}>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <Image
                    src={getBookImageSrc(book?.imgUrl)}
                    onError={showPlaceholder}
                    alt={book?.title || "Book"}
                    width={36}
                    height={50}
                    style={{ objectFit: "cover" }}
                    rounded
                  />
                  {book?._id ? (
                    <Link to={`/book/${book._id}`}>{book.title}</Link>
                  ) : (
                    <span className="text-muted">(book removed)</span>
                  )}
                </div>
              </td>
              <td style={{ minWidth: 220 }}>
                <StarRating value={review.rating} size={13} />
                <div className="fw-semibold">{review.title}</div>
                {review.review && (
                  <div className="small text-muted">{review.review}</div>
                )}
              </td>
              <td className="text-nowrap">{review.userName}</td>
              <td className="text-nowrap">{formatDate(review.createdAt)}</td>
              <td>
                <Badge bg={review.isApproved ? "success" : "warning"}>
                  {review.isApproved ? "Approved" : "Pending"}
                </Badge>
              </td>
              <td className="text-nowrap">
                {review.isApproved ? (
                  <Button
                    size="sm"
                    variant="outline-secondary"
                    className="me-2"
                    disabled={isPending}
                    onClick={() => onHide(review)}
                  >
                    Hide
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="success"
                    className="me-2"
                    disabled={isPending}
                    onClick={() => onApprove(review)}
                  >
                    Approve
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline-danger"
                  disabled={isPending}
                  onClick={() => onDelete(review)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
};

export default AdminReviewTable;
