import { useEffect, useMemo, useState } from "react";
import { Tab, Tabs } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteReviewAction,
  fetchAdminReviewsAction,
  setReviewApprovalAction,
} from "@features/review/reviewAction";
import AdminReviewTable from "@components/review/AdminReviewTable";

//Admin: moderate reviews (/user/review, wrapped in AdminRoute).
//Container: fetches the list, splits it into tabs and handles the clicks.
const ReviewPage = () => {
  const dispatch = useDispatch();
  const { adminReviews } = useSelector((state) => state.reviewInfo);
  const [pendingId, setPendingId] = useState(null); //only this row is disabled

  useEffect(() => {
    dispatch(fetchAdminReviewsAction());
  }, [dispatch]);

  //counts and rows come from one list, so they always agree
  const { pending, approved } = useMemo(
    () => ({
      pending: adminReviews.filter((review) => !review.isApproved),
      approved: adminReviews.filter((review) => review.isApproved),
    }),
    [adminReviews],
  );

  //each action refetches the list (in the action), so the row moves tab by itself
  const run = async (review, action) => {
    setPendingId(review._id);
    await dispatch(action);
    setPendingId(null);
  };

  const handlers = {
    pendingId,
    onApprove: (review) =>
      run(review, setReviewApprovalAction(review._id, true)),
    onHide: (review) => run(review, setReviewApprovalAction(review._id, false)),
    onDelete: (review) =>
      window.confirm(
        `Delete "${review.title}" by ${review.userName}? The member will be able to review that loan again.`,
      ) && run(review, deleteReviewAction(review._id)),
  };

  return (
    <div className="p-3">
      <h3 className="mb-1">Reviews</h3>
      <p className="text-muted">
        Only approved reviews are public and count toward a book&apos;s rating.
      </p>
      <hr />

      <Tabs defaultActiveKey="pending" className="mb-3">
        <Tab eventKey="pending" title={`Pending (${pending.length})`}>
          <AdminReviewTable
            {...handlers}
            reviews={pending}
            emptyMessage="Nothing waiting for approval."
          />
        </Tab>
        <Tab eventKey="approved" title={`Approved (${approved.length})`}>
          <AdminReviewTable
            {...handlers}
            reviews={approved}
            emptyMessage="No approved reviews yet."
          />
        </Tab>
        <Tab eventKey="all" title={`All (${adminReviews.length})`}>
          <AdminReviewTable
            {...handlers}
            reviews={adminReviews}
            emptyMessage="No reviews yet."
          />
        </Tab>
      </Tabs>
    </div>
  );
};

export default ReviewPage;
