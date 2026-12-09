import { Row } from "react-bootstrap";
import StatCard from "@components/common/StatCard";
import { MAX_ACTIVE_BORROWS } from "@services/utils/borrowStatus";

//Presentational: the numbers are worked out by the page from borrowInfo.borrows,
//so they always match the table below them
const BorrowStats = ({ current = 0, overdue = 0, total = 0 }) => {
  const atLimit = current >= MAX_ACTIVE_BORROWS;

  return (
    <Row xs={1} md={3} className="g-3 mb-4">
      <StatCard
        label="Borrowed now"
        value={`${current} / ${MAX_ACTIVE_BORROWS}`}
        hint={atLimit ? "Limit reached: return a book to borrow more" : null}
        tone={atLimit ? "warning" : null}
      />
      <StatCard
        label="Overdue"
        value={overdue}
        hint={overdue ? "Please return these as soon as possible" : null}
        tone={overdue ? "danger" : null}
      />
      <StatCard label="Total borrowed" value={total} />
    </Row>
  );
};

export default BorrowStats;
