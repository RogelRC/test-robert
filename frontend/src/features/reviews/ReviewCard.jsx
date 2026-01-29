import '../../styles/ReviewCard.css'
import { useReviewApproval } from '../../hooks/useReviewApproval'

function ReviewCard({ review, onPropertyClick }) {
  const {
    approved,
    loading,
    toggleApproval,
  } = useReviewApproval(review.id, review.approved || false)

  const getReviewTypeLabel = (type) =>
    type === 'host-to-guest' ? 'Host Review' : 'Guest Review'

  const getCategoryColor = (rating) => {
    if (rating >= 9) return '#27ae60'
    if (rating >= 7) return '#f39c12'
    return '#e74c3c'
  }

  return (
    <div className={`review-card ${approved ? 'approved' : ''}`}>
      <div className="review-header">
        <div className="review-meta">
          <h3>{review.guestName}</h3>
          <button
            type="button"
            className="property-link"
            onClick={() => onPropertyClick(review.listingName)}
          >
            {review.listingName}
          </button>
          <div className="review-info">
            <span className="badge badge-type">
              {getReviewTypeLabel(review.type)}
            </span>
            <span className="badge badge-channel">{review.channel}</span>
            <span className="badge badge-date">
              {new Date(review.submittedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        <div className="review-rating">
          <div className="overall-rating">{review.overallRating.toFixed(1)}</div>
        </div>
      </div>

      <p className="review-text">{review.publicReview}</p>

      <div className="categories">
        {review.reviewCategory &&
          review.reviewCategory.map((cat) => (
            <div key={cat.category} className="category-item">
              <div className="category-name">{cat.category}</div>
              <div
                className="category-bar"
                style={{
                  width: `${(cat.rating / 10) * 100}%`,
                  backgroundColor: getCategoryColor(cat.rating),
                }}
              >
                <span className="rating-value">{cat.rating}</span>
              </div>
            </div>
          ))}
      </div>

      <div className="review-actions">
        <button
          type="button"
          className={`approval-btn ${approved ? 'approved' : ''}`}
          onClick={toggleApproval}
          disabled={loading}
        >
          {approved ? '✓ Approved' : 'Approve for Display'}
        </button>
      </div>
    </div>
  )
}

export default ReviewCard

