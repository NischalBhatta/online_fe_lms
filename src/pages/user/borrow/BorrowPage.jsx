import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyBorrowsAction } from "@features/borrow/borrowAction";
import BorrowHistoryTable from "@components/borrow/BorrowHistoryTable";
import useReturnBook from "../../../hooks/useReturnBook";
import { MAX_ACTIVE_BORROWS } from "@services/utils/borrowStatus";

//User: full borrowing history (/user/borrow-history).
//Container: gets the data and hands it to the presentational table.
const BorrowPage = () => {
  const dispatch = useDispatch();
  const { borrows, isLoading } = useSelector((state) => state.borrowInfo);
  const { pendingId, handleOnReturn } = useReturnBook();

  useEffect(() => {
    dispatch(fetchMyBorrowsAction());
  }, [dispatch]);

  const activeCount = borrows.filter((borrow) => !borrow.isReturned).length;

  return (
    <div className="p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="m-0">Borrow History</h3>
        <Link to="/">Browse books &rarr;</Link>
      </div>
      <p className="text-muted">
        You have {activeCount} of {MAX_ACTIVE_BORROWS} books borrowed right now.
      </p>
      <hr />

      <BorrowHistoryTable
        borrows={borrows}
        isLoading={isLoading}
        pendingId={pendingId}
        onReturn={handleOnReturn}
        emptyMessage="You haven't borrowed any books yet."
      />
    </div>
  );
};

export default BorrowPage;
