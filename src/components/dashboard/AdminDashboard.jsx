import { useEffect, useMemo } from "react";
import { Badge, Button, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchAdminBooksAction } from "@features/book/bookAction";
import { fetchAllBorrowsAction } from "@features/borrow/borrowAction";
import { fetchAdminReviewsAction } from "@features/review/reviewAction";
import StatCard from "@components/common/StatCard";
import AdminBookTable from "@components/book/AdminBookTable";
import useDeleteBook from "../../hooks/useDeleteBook";
import { formatDate } from "@services/utils/date";
import { getBorrowStatus } from "@services/utils/borrowStatus";

const RECENT_BOOKS = 5;

//Admin: library overview. Everything is derived from three lists the admin pages
//already use (books, allBorrows, adminReviews), so no extra stats endpoint is needed.
const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { books } = useSelector((state) => state.bookInfo);
  const { allBorrows } = useSelector((state) => state.borrowInfo);
  const { adminReviews } = useSelector((state) => state.reviewInfo);
  const { pendingId, handleOnDelete } = useDeleteBook();

  //independent requests: each section fills in as its data arrives
  useEffect(() => {
    dispatch(fetchAdminBooksAction());
    dispatch(fetchAllBorrowsAction());
    dispatch(fetchAdminReviewsAction());
  }, [dispatch]);

  const stats = useMemo(() => {
    //most urgent first: earliest due date (overdue ones) at the top
    const onLoan = allBorrows
      .filter((borrow) => !borrow.isReturned)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    const active = books.filter((book) => book.status === "active").length;

    return {
      onLoan,
      active,
      inactive: books.length - active,
      overdue: onLoan.filter((b) => getBorrowStatus(b).label === "Overdue")
        .length,
      pendingReviews: adminReviews.filter((review) => !review.isApproved)
        .length,
    };
  }, [books, allBorrows, adminReviews]);

  return (
    <div className="p-3">
      <h3 className="mb-3">Admin Dashboard</h3>

      <Row xs={1} sm={2} lg={4} className="g-3 mb-4">
        <StatCard
          label="Books"
          value={books.length}
          hint={`${stats.active} active · ${stats.inactive} inactive`}
        />
        <StatCard label="On loan" value={stats.onLoan.length} />
        <StatCard
          label="Overdue"
          value={stats.overdue}
          tone={stats.overdue ? "danger" : null}
        />
        <StatCard
          label="Pending reviews"
          value={stats.pendingReviews}
          tone={stats.pendingReviews ? "warning" : null}
          action={
            stats.pendingReviews ? (
              <Link to="/user/review">Review now &rarr;</Link>
            ) : null
          }
        />
      </Row>

      <div className="d-flex flex-wrap gap-2 mb-4">
        <Link to="/user/new-book">
          <Button>+ Add book</Button>
        </Link>
        <Link to="/user/books">
          <Button variant="outline-primary">Manage books</Button>
        </Link>
        <Link to="/user/review">
          <Button variant="outline-primary">Moderate reviews</Button>
        </Link>
      </div>

      <h5>Books on loan</h5>
      {stats.onLoan.length ? (
        <Table striped bordered hover responsive className="align-middle mb-4">
          <thead>
            <tr>
              <th>Book</th>
              <th>Borrower</th>
              <th>Borrowed</th>
              <th>Due</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.onLoan.map((borrow) => {
              const status = getBorrowStatus(borrow);
              const borrower = borrow.userId; //populated: { fName, lName, email }
              return (
                <tr key={borrow._id}>
                  <td>
                    <Link to={`/book/${borrow.bookId}`}>{borrow.bookTitle}</Link>
                  </td>
                  <td>
                    {borrower?.fName ? (
                      <>
                        {borrower.fName} {borrower.lName}
                        <div className="small text-muted">{borrower.email}</div>
                      </>
                    ) : (
                      <span className="text-muted">(user removed)</span>
                    )}
                  </td>
                  <td className="text-nowrap">{formatDate(borrow.createdAt)}</td>
                  <td
                    className={`text-nowrap ${status.label === "Overdue" ? "text-danger fw-semibold" : ""}`}
                  >
                    {formatDate(borrow.dueDate)}
                  </td>
                  <td>
                    <Badge bg={status.bg}>{status.label}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      ) : (
        <p className="text-muted mb-4">No books are on loan right now.</p>
      )}

      <div className="d-flex justify-content-between align-items-center">
        <h5 className="m-0">Recently added books</h5>
        <Link to="/user/books">Manage all books &rarr;</Link>
      </div>
      <div className="mt-2">
        <AdminBookTable
          books={books.slice(0, RECENT_BOOKS)} //admin list is newest first
          pendingId={pendingId}
          onDelete={handleOnDelete}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
