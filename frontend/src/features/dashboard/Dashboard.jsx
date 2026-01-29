import { useState, useEffect } from 'react'
import '../../styles/Dashboard.css'
import ReviewTable from './ReviewTable'
import PropertyStats from './PropertyStats'
import { useDashboardData } from '../../hooks/useDashboardData'

function Dashboard({ onSelectProperty }) {
  const { properties, reviews, loading } = useDashboardData()
  const [filteredReviews, setFilteredReviews] = useState([])
  const [selectedProperty, setSelectedProperty] = useState('')
  const [selectedChannel, setSelectedChannel] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [ratingFilter, setRatingFilter] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [sortOrder, setSortOrder] = useState('desc')

  // Apply filters
  useEffect(() => {
    let filtered = [...reviews]

    if (selectedProperty) {
      filtered = filtered.filter((r) => r.listingName === selectedProperty)
    }
    if (selectedChannel) {
      filtered = filtered.filter((r) => r.channel === selectedChannel)
    }
    if (selectedType) {
      filtered = filtered.filter((r) => r.type === selectedType)
    }
    if (ratingFilter) {
      const minRating = parseFloat(ratingFilter)
      filtered = filtered.filter((r) => r.overallRating >= minRating)
    }

    // Sort
    filtered.sort((a, b) => {
      let compareA
      let compareB
      if (sortBy === 'rating') {
        compareA = a.overallRating
        compareB = b.overallRating
      } else {
        compareA = new Date(a.submittedAt)
        compareB = new Date(b.submittedAt)
      }
      return sortOrder === 'asc' ? compareA - compareB : compareB - compareA
    })

    setFilteredReviews(filtered)
  }, [
    selectedProperty,
    selectedChannel,
    selectedType,
    ratingFilter,
    sortBy,
    sortOrder,
    reviews,
  ])

  const getUniqueChannels = () => [...new Set(reviews.map((r) => r.channel))]
  const getReviewTypes = () => [...new Set(reviews.map((r) => r.type))]

  const clearFilters = () => {
    setSelectedProperty('')
    setSelectedChannel('')
    setSelectedType('')
    setRatingFilter('')
    setSortBy('date')
    setSortOrder('desc')
  }

  if (loading) {
    return (
      <div className="dashboard">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Flex Living - Reviews Dashboard</h1>
        <p>Manage property reviews and approve content for public display</p>
      </header>

      <PropertyStats properties={properties} />

      <div className="filters-section">
        <div className="filters-header">
          <h2>Filters &amp; Sorting</h2>
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear All Filters
          </button>
        </div>
        <div className="filters-grid">
          <div className="filter-group">
            <label>Property</label>
            <select
              value={selectedProperty}
              onChange={(e) => setSelectedProperty(e.target.value)}
            >
              <option value="">All Properties</option>
              {properties.map((prop) => (
                <option key={prop.name} value={prop.name}>
                  {prop.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Channel</label>
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
            >
              <option value="">All Channels</option>
              {getUniqueChannels().map((channel) => (
                <option key={channel} value={channel}>
                  {channel}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Review Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="">All Types</option>
              {getReviewTypes().map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Minimum Rating</label>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="">All Ratings</option>
              <option value="9">9+</option>
              <option value="8">8+</option>
              <option value="7">7+</option>
              <option value="5">5+</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Date</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Order</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      </div>

      <ReviewTable reviews={filteredReviews} onPropertyClick={onSelectProperty} />
    </div>
  )
}

export default Dashboard

