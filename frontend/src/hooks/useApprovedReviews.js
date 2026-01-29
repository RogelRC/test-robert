import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function useApprovedReviews(propertyName) {
  const [approvedReviews, setApprovedReviews] = useState([])
  const [stats, setStats] = useState({ totalReviews: 0, avgRating: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchApprovedReviews = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(
          `${API_URL}/api/reviews/approved/${encodeURIComponent(propertyName)}`,
        )
        const data = await response.json()
        const result = data.result || []
        setApprovedReviews(result)

        if (result.length > 0) {
          const avgRating = (
            result.reduce((sum, r) => sum + r.overallRating, 0) /
            result.length
          ).toFixed(1)
          setStats({ totalReviews: result.length, avgRating })
        } else {
          setStats({ totalReviews: 0, avgRating: 0 })
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error fetching approved reviews:', err)
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    if (propertyName) {
      fetchApprovedReviews()
    }
  }, [propertyName])

  return { approvedReviews, stats, loading, error }
}

