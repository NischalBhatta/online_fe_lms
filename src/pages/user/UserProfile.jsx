import { useEffect, useMemo } from "react";
import { Tab, Tabs } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyBorrowsAction } from "@features/borrow/borrowAction";
import ProfileCard from "@components/user/ProfileCard";
import BorrowStats from "@components/borrow/BorrowStats";
import BorrowHistoryTable from "@components/borrow/BorrowHistoryTable";
import useReturnBook from "../../hooks/useReturnBook";
import { getBorrowStatus } from "@services/utils/borrowStatus";

//User: profile + borrowing history (/user/user-profile).
//Container: everything shown is derived from two Redux values (user, borrows),
//so the stats, tab counts and tables can never disagree with each other.
const UserProfile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.userInfo);
  const { borrows, isLoading } = useSelector((state) => state.borrowInfo);
  const { pendingId, handleOnReturn } = useReturnBook();

  useEffect(() => {
    dispatch(fetchMyBorrowsAction());
  }, [dispatch]);

  //recalculated only when borrows changes
  const { current, returned, overdueCount } = useMemo(() => {
    const current = borrows.filter((borrow) => !borrow.isReturned);
    return {
      current,
      returned: borrows.filter((borrow) => borrow.isReturned),
      overdueCount: current.filter(
        (borrow) => getBorrowStatus(borrow).label === "Overdue",
      ).length,
    };
  }, [borrows]);

  //same props for every tab; only the rows and the empty message differ
  const tableProps = { isLoading, pendingId, onReturn: handleOnReturn };

  return (
    <div className="p-3">
      <h3 className="mb-3">My Profile</h3>

      <ProfileCard user={user} />

      <BorrowStats
        current={current.length}
        overdue={overdueCount}
        total={borrows.length}
      />

      <h5 className="mb-3">Borrowing history</h5>
      <Tabs defaultActiveKey="current" className="mb-3">
        <Tab eventKey="current" title={`Current (${current.length})`}>
          <BorrowHistoryTable
            {...tableProps}
            borrows={current}
            emptyMessage="You have no books right now."
          />
        </Tab>
        <Tab eventKey="returned" title={`Returned (${returned.length})`}>
          <BorrowHistoryTable
            {...tableProps}
            borrows={returned}
            emptyMessage="Nothing returned yet."
          />
        </Tab>
        <Tab eventKey="all" title={`All (${borrows.length})`}>
          <BorrowHistoryTable
            {...tableProps}
            borrows={borrows}
            emptyMessage="You haven't borrowed any books yet."
          />
        </Tab>
      </Tabs>
    </div>
  );
};

export default UserProfile;
