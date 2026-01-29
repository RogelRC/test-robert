import '../../styles/ReviewTable.css'
import ReviewCard from '../reviews/ReviewCard'

function ReviewTable({ reviews, onPropertyClick }) {
  return (
    <div className="reviews-section">
      <h2>Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p className="no-reviews">No reviews found matching your filters.</p>
      ) : (
        <div className="reviews-grid">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onPropertyClick={onPropertyClick}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ReviewTable

