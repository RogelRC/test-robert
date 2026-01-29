import { useState, useEffect } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function useDashboardData() {
  const [properties, setProperties] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const [propsRes, reviewsRes] = await Promise.all([
          fetch(`${API_URL}/api/properties`),
          fetch(`${API_URL}/api/reviews/hostaway`),
        ])
        const propsData = await propsRes.json()
        const reviewsData = await reviewsRes.json()

        setProperties(propsData.result || [])
        setReviews(reviewsData.result || [])
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error fetching dashboard data:', err)
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { properties, reviews, loading, error }
}

