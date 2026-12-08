import { useState } from "react";
import { BsStar, BsStarFill, BsStarHalf } from "react-icons/bs";

const STARS = [1, 2, 3, 4, 5];

//star n is full / half / empty for a value rounded to the nearest half
const StarIcon = ({ n, value, size }) => {
  if (n <= value) return <BsStarFill size={size} />;
  if (n - 0.5 <= value) return <BsStarHalf size={size} />;
  return <BsStar size={size} />;
};

//Display mode: <StarRating value={4.5} />
//Input mode:   <StarRating value={rating} onChange={setRating} />
const StarRating = ({ value = 0, onChange, size = 18 }) => {
  const [hover, setHover] = useState(0); //input mode: previews the star under the mouse

  if (!onChange) {
    const rounded = Math.round(value * 2) / 2;
    return (
      <span
        className="text-warning d-inline-flex gap-1"
        role="img"
        aria-label={`Rated ${value} out of 5`}
      >
        {STARS.map((n) => (
          <StarIcon key={n} n={n} value={rounded} size={size} />
        ))}
      </span>
    );
  }

  const shown = hover || value;
  return (
    <span
      className="d-inline-flex gap-1"
      role="group"
      aria-label="Your rating"
      onMouseLeave={() => setHover(0)}
    >
      {STARS.map((n) => (
        <button
          key={n}
          type="button" //never submits the surrounding form
          className="btn btn-link p-0 text-warning lh-1"
          aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
          aria-pressed={value === n}
          onMouseEnter={() => setHover(n)}
          onFocus={() => setHover(n)}
          onBlur={() => setHover(0)}
          onClick={() => onChange(n)}
        >
          <StarIcon n={n} value={shown} size={size} />
        </button>
      ))}
    </span>
  );
};

export default StarRating;
