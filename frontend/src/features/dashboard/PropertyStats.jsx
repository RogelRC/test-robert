import '../../styles/PropertyStats.css'

function PropertyStats({ properties }) {
  const totalReviews = properties.reduce((sum, p) => sum + p.reviewCount, 0)
  const avgRating =
    properties.length > 0
      ? (
          properties.reduce((sum, p) => sum + p.avgRating, 0) /
          properties.length
        ).toFixed(1)
      : 0

  return (
    <div className="stats-section">
      <div className="stat-card">
        <h3>{properties.length}</h3>
        <p>Properties</p>
      </div>
      <div className="stat-card">
        <h3>{totalReviews}</h3>
        <p>Total Reviews</p>
      </div>
      <div className="stat-card">
        <h3>{avgRating}</h3>
        <p>Average Rating</p>
      </div>
    </div>
  )
}

export default PropertyStats

