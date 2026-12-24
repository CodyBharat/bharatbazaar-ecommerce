// Shows a rating with star symbols, for example 4 filled stars out of 5.
export default function RatingStars({ rating, showValue = true }) {
  const rounded = Math.round(Number(rating || 0));
  const stars = [1, 2, 3, 4, 5].map((position) => (
    <span
      key={position}
      className={position <= rounded ? "star star-filled" : "star"}
      aria-hidden="true"
    >
      ★
    </span>
  ));

  return (
    <span className="rating-stars" aria-label={`Rated ${rating} out of 5`}>
      {stars}
      {showValue && <span className="rating-value">{Number(rating).toFixed(1)}</span>}
    </span>
  );
}
