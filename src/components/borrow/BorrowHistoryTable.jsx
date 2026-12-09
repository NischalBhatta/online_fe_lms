import { Badge, Button, Image, Spinner, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { formatDate } from "@services/utils/date";
import { getBorrowStatus } from "@services/utils/borrowStatus";
import { getBookImageSrc, showPlaceholder } from "@services/utils/imageUrl";

//Last column: Return (on loan) / Rate (returned, not reviewed) / Reviewed.
//Rate links to the form on the book's page (#rate), so there is only one review form.
const RowAction = ({ borrow, isPending, onReturn }) => {
  if (!borrow.isReturned) {
    return onReturn ? (
      <Button
        size="sm"
        variant="success"
        disabled={isPending}
        onClick={() => onReturn(borrow)}
      >
        {isPending ? "Returning..." : "Return"}
      </Button>
    ) : null;
  }

  if (!borrow.reviewId) {
    return (
      <Link to={`/book/${borrow.bookId}#rate`}>
        <Button size="sm" variant="outline-warning">
          Rate
        </Button>
      </Link>
    );
  }

  return (
    <Badge bg="light" text="success" className="border border-success">
      Reviewed
    </Badge>
  );
};

//Presentational: shows the borrows it is given and reports Return clicks via onReturn.
//Rows use the borrow's own snapshot (bookTitle, thumbnail), so no Book lookup is needed
//and old rows still read correctly if the book was renamed or deleted.
const BorrowHistoryTable = ({
  borrows = [],
  isLoading,
  pendingId, //_id of the row being returned right now
  onReturn,
  emptyMessage = "No borrowing history yet.",
}) => {
  //spinner only on the first load: a refetch after a return keeps the old rows on screen
  if (isLoading && !borrows.length) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (!borrows.length) {
    return <p className="text-center text-muted py-5">{emptyMessage}</p>;
  }

  return (
    <Table striped bordered hover responsive className="align-middle">
      <thead>
        <tr>
          <th>#</th>
          <th>Book</th>
          <th>Borrowed</th>
          <th>Due</th>
          <th>Returned</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {borrows.map((borrow, i) => {
          const status = getBorrowStatus(borrow);
          const isPending = pendingId === borrow._id;

          return (
            <tr key={borrow._id}>
              <td>{i + 1}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <Image
                    src={getBookImageSrc(borrow.thumbnail)}
                    onError={showPlaceholder}
                    alt={borrow.bookTitle}
                    width={40}
                    height={56}
                    style={{ objectFit: "cover" }}
                    rounded
                  />
                  <Link to={`/book/${borrow.bookId}`}>{borrow.bookTitle}</Link>
                </div>
              </td>
              <td className="text-nowrap">{formatDate(borrow.createdAt)}</td>
              <td
                className={
                  status.label === "Overdue"
                    ? "text-nowrap text-danger fw-semibold"
                    : "text-nowrap"
                }
              >
                {formatDate(borrow.dueDate)}
              </td>
              <td className="text-nowrap">
                {borrow.returnedDate ? formatDate(borrow.returnedDate) : "–"}
              </td>
              <td>
                <Badge bg={status.bg}>{status.label}</Badge>
              </td>
              <td className="text-nowrap">
                <RowAction
                  borrow={borrow}
                  isPending={isPending}
                  onReturn={onReturn}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
};

export default BorrowHistoryTable;
