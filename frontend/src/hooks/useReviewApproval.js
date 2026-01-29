import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function useReviewApproval(reviewId, initialApproved = false) {
  const [approved, setApproved] = useState(initialApproved)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const toggleApproval = async () => {
    setLoading(true)
    try {
      setError(null)
      const response = await fetch(`${API_URL}/api/reviews/${reviewId}/approve`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approved: !approved }),
      })
      if (!response.ok) return
      setApproved(!approved)
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Error updating review:', err)
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  return { approved, loading, error, toggleApproval }
}

