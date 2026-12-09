import { useEffect, useMemo } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyBorrowsAction } from "@features/borrow/borrowAction";
import BorrowStats from "@components/borrow/BorrowStats";
import { getBorrowStatus } from "@services/utils/borrowStatus";

//Member: a short overview using the same stats as the profile page
const MemberDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.userInfo);
  const { borrows } = useSelector((state) => state.borrowInfo);

  useEffect(() => {
    dispatch(fetchMyBorrowsAction());
  }, [dispatch]);

  const { current, overdue } = useMemo(() => {
    const current = borrows.filter((borrow) => !borrow.isReturned);
    return {
      current: current.length,
      overdue: current.filter((b) => getBorrowStatus(b).label === "Overdue")
        .length,
    };
  }, [borrows]);

  return (
    <div className="p-3">
      <h3 className="mb-1">Welcome back, {user?.fName}</h3>
      <p className="text-muted">Here&apos;s a quick look at your library account.</p>

      <BorrowStats current={current} overdue={overdue} total={borrows.length} />

      <div className="d-flex flex-wrap gap-2">
        <Link to="/">
          <Button>Browse books</Button>
        </Link>
        <Link to="/user/borrow-history">
          <Button variant="outline-primary">Borrow history</Button>
        </Link>
        <Link to="/user/user-profile">
          <Button variant="outline-primary">My profile</Button>
        </Link>
      </div>
    </div>
  );
};

export default MemberDashboard;
