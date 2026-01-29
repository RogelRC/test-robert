import '../../styles/PropertyPage.css'
import ApprovedReviewsList from '../reviews/ApprovedReviewsList'
import { useApprovedReviews } from '../../hooks/useApprovedReviews'

function PropertyPage({ propertyName, onBack }) {
  const { approvedReviews, stats, loading } = useApprovedReviews(propertyName)

  return (
    <div className="property-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <header className="property-header">
        <h1>{propertyName}</h1>
        <div className="property-stats">
          <div className="stat">
            <span className="stat-value">{stats.avgRating}</span>
            <span className="stat-label">Average Rating</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats.totalReviews}</span>
            <span className="stat-label">Approved Reviews</span>
          </div>
        </div>
      </header>

      <section className="property-details">
        <div className="property-content">
          <div className="property-description">
            <h2>About This Property</h2>
            <p>
              Premium accommodation in the heart of London with modern amenities
              and excellent location.
            </p>
          </div>

          <div className="reviews-section">
            <h2>Guest Reviews</h2>
            {loading ? (
              <p>Loading reviews...</p>
            ) : approvedReviews.length === 0 ? (
              <p className="no-reviews">No approved reviews yet.</p>
            ) : (
              <ApprovedReviewsList reviews={approvedReviews} />
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PropertyPage

