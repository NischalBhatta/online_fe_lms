import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import useForm from "../../hooks/useForm";
import { submitReviewAction } from "@features/review/reviewAction";
import StarRating from "./StarRating";

const RATING_LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

//Self-contained: the page only says which borrow is being reviewed.
//After a successful submit, my borrows are refetched (this borrow gets a reviewId),
//so the page swaps this form for "awaiting approval" by itself.
const ReviewForm = ({ borrowId }) => {
  const dispatch = useDispatch();
  const { form, handleOnChange } = useForm({ title: "", review: "" });
  const [rating, setRating] = useState(0);
  const [isPending, setIsPending] = useState(false);

  const canSubmit = rating > 0 && form.title.trim() && !isPending;

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsPending(true);
    await dispatch(
      submitReviewAction({
        borrowId,
        rating,
        title: form.title.trim(),
        review: form.review.trim(),
      }),
    );
    setIsPending(false);
  };

  return (
    <Form onSubmit={handleOnSubmit}>
      <Form.Group className="mb-3">
        <Form.Label className="d-block">Your rating</Form.Label>
        <StarRating value={rating} onChange={setRating} size={26} />
        <span className="ms-2 text-muted">
          {rating ? `${rating} – ${RATING_LABELS[rating]}` : "Pick 1 to 5 stars"}
        </span>
      </Form.Group>

      {/* maxLength matches the backend's Joi rules (100 / 1000) */}
      <Form.Group className="mb-3" controlId="reviewTitle">
        <Form.Label>Title</Form.Label>
        <Form.Control
          name="title"
          value={form.title}
          onChange={handleOnChange}
          maxLength={100}
          placeholder="Sum it up in a few words"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="reviewText">
        <Form.Label>Review (optional)</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="review"
          value={form.review}
          onChange={handleOnChange}
          maxLength={1000}
          placeholder="What did you think?"
        />
      </Form.Group>

      <Button type="submit" disabled={!canSubmit}>
        {isPending ? "Submitting..." : "Submit review"}
      </Button>
    </Form>
  );
};

export default ReviewForm;
