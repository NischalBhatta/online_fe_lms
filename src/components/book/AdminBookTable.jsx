import { Badge, Button, Image, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getBookImageSrc, showPlaceholder } from "@services/utils/imageUrl";
import StarRating from "@components/review/StarRating";

//Admin: book management table, shared by the Books page and the dashboard.
//Presentational: shows the books it is given and reports Delete clicks.
const AdminBookTable = ({
  books = [],
  pendingId,
  onDelete,
  emptyMessage = 'No books yet. Click "Add New Book" to add the first one.',
}) => {
  if (!books.length) {
    return <p className="text-muted">{emptyMessage}</p>;
  }

  return (
    <Table striped bordered hover responsive className="align-middle">
      <thead>
        <tr>
          <th>#</th>
          <th>Cover</th>
          <th>Title</th>
          <th>Author</th>
          <th>ISBN</th>
          <th>Rating</th>
          <th>Status</th>
          <th>Availability</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book, i) => (
          <tr key={book._id}>
            <td>{i + 1}</td>
            <td>
              <Image
                src={getBookImageSrc(book.imgUrl)}
                onError={showPlaceholder}
                alt={book.title}
                width={50}
                height={70}
                style={{ objectFit: "cover" }}
                rounded
              />
            </td>
            <td>
              <Link to={`/book/${book._id}`}>{book.title}</Link>
              {book.year && <div className="text-muted small">{book.year}</div>}
            </td>
            <td>{book.author}</td>
            <td>{book.isbn}</td>
            <td className="text-nowrap">
              {book.reviewCount > 0 ? (
                <>
                  <StarRating value={book.averageRating} size={12} />
                  <div className="small text-muted">
                    {book.averageRating} ({book.reviewCount})
                  </div>
                </>
              ) : (
                <span className="small text-muted">–</span>
              )}
            </td>
            <td>
              <Badge bg={book.status === "active" ? "success" : "secondary"}>
                {book.status}
              </Badge>
            </td>
            <td>
              <Badge bg={book.available ? "info" : "warning"}>
                {book.available ? "Available" : "Not available"}
              </Badge>
            </td>
            <td className="text-nowrap">
              <Link to={`/user/edit-book/${book._id}`}>
                <Button size="sm" variant="warning" className="me-2">
                  Edit
                </Button>
              </Link>
              <Button
                size="sm"
                variant="danger"
                disabled={pendingId === book._id}
                onClick={() => onDelete(book)}
              >
                {pendingId === book._id ? "Deleting..." : "Delete"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default AdminBookTable;
