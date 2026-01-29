import '../../styles/ApprovedReviewsList.css'

function ApprovedReviewsList({ reviews }) {
  return (
    <div className="approved-reviews-list">
      {reviews.map((review) => (
        <div key={review.id} className="approved-review-item">
          <div className="review-header">
            <div className="reviewer-info">
              <h4>{review.guestName}</h4>
              <span className="review-date">
                {new Date(review.submittedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="review-rating">
              <span className="rating-badge">
                {review.overallRating.toFixed(1)}
              </span>
            </div>
          </div>

          <p className="review-text">{review.publicReview}</p>

          {review.reviewCategory && (
            <div className="category-highlights">
              {review.reviewCategory
                .filter((cat) => cat.rating >= 9)
                .map((cat) => (
                  <span key={cat.category} className="highlight-tag">
                    ★ {cat.category.replace('_', ' ')} ({cat.rating}/10)
                  </span>
                ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default ApprovedReviewsList

