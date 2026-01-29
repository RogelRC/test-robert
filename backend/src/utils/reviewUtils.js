// Utility helpers for working with review data

/**
 * Calculate the average rating for a review.
 * Falls back to the top-level rating if there is no category breakdown.
 * @param {Object} review
 * @returns {number}
 */
function calculateAverageRating(review) {
  if (!review.reviewCategory || review.reviewCategory.length === 0) {
    return review.rating || 0;
  }

  const sum = review.reviewCategory.reduce(
    (acc, cat) => acc + cat.rating,
    0,
  );

  // Round to 1 decimal place
  return Math.round((sum / review.reviewCategory.length) * 10) / 10;
}

/**
 * Normalize reviews for display by adding derived properties.
 * @param {Array} reviews
 * @returns {Array}
 */
function normalizeReviews(reviews) {
  return reviews.map((review) => ({
    ...review,
    overallRating: calculateAverageRating(review),
    date: new Date(review.submittedAt),
  }));
}

module.exports = {
  calculateAverageRating,
  normalizeReviews,
};

