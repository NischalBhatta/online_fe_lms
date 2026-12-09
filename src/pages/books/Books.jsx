import { useEffect } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchAdminBooksAction } from "@features/book/bookAction";
import AdminBookTable from "@components/book/AdminBookTable";
import useDeleteBook from "../../hooks/useDeleteBook";

//Admin: list of all books (container: fetches them, the table draws them)
const Books = () => {
  const dispatch = useDispatch();
  const { books } = useSelector((state) => state.bookInfo);
  const { pendingId, handleOnDelete } = useDeleteBook();

  useEffect(() => {
    dispatch(fetchAdminBooksAction());
  }, [dispatch]);

  return (
    <div className="p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="m-0">Books</h3>
        <Link to="/user/new-book">
          <Button variant="primary">+ Add New Book</Button>
        </Link>
      </div>
      <hr />

      <AdminBookTable
        books={books}
        pendingId={pendingId}
        onDelete={handleOnDelete}
      />
    </div>
  );
};

export default Books;
