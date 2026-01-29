const { mockReviews } = require("../data/mockReviews");
const {
  calculateAverageRating,
  normalizeReviews,
} = require("../utils/reviewUtils");

/**
 * Get all distinct properties with review counts and average ratings.
 * @returns {Array}
 */
function getProperties() {
  const properties = [...new Set(mockReviews.map((r) => r.listingName))];

  return properties.map((name) => {
    const reviewsForProperty = mockReviews.filter(
      (r) => r.listingName === name,
    );
    const avgRating =
      reviewsForProperty.reduce(
        (sum, r) => sum + calculateAverageRating(r),
        0,
      ) / reviewsForProperty.length;

    return {
      name,
      reviewCount: reviewsForProperty.length,
      avgRating,
    };
  });
}

/**
 * Get reviews for the Hostaway-style endpoint with filtering and sorting.
 * @param {Object} query
 * @returns {Array}
 */
function getFilteredReviews(query) {
  const {
    listing,
    channel,
    minRating,
    maxRating,
    startDate,
    endDate,
    sortBy = "date",
    sortOrder = "desc",
    type,
  } = query;

  let filtered = [...mockReviews];

  if (listing) {
    filtered = filtered.filter((r) =>
      r.listingName.toLowerCase().includes(listing.toLowerCase()),
    );
  }

  if (channel) {
    filtered = filtered.filter((r) => r.channel === channel);
  }

  if (type) {
    filtered = filtered.filter((r) => r.type === type);
  }

  if (minRating) {
    filtered = filtered.filter(
      (r) => calculateAverageRating(r) >= parseFloat(minRating),
    );
  }

  if (maxRating) {
    filtered = filtered.filter(
      (r) => calculateAverageRating(r) <= parseFloat(maxRating),
    );
  }

  if (startDate) {
    filtered = filtered.filter(
      (r) => new Date(r.submittedAt) >= new Date(startDate),
    );
  }

  if (endDate) {
    filtered = filtered.filter(
      (r) => new Date(r.submittedAt) <= new Date(endDate),
    );
  }

  const normalized = normalizeReviews(filtered);

  normalized.sort((a, b) => {
    let compareA;
    let compareB;

    switch (sortBy) {
      case "rating":
        compareA = a.overallRating;
        compareB = b.overallRating;
        break;
      case "date":
      default:
        compareA = a.date;
        compareB = b.date;
        break;
    }

    return sortOrder === "asc" ? compareA - compareB : compareB - compareA;
  });

  return normalized;
}

/**
 * Get a single review by ID.
 * @param {number|string} id
 * @returns {Object|undefined}
 */
function getReviewById(id) {
  const numericId = parseInt(id, 10);
  return mockReviews.find((r) => r.id === numericId);
}

/**
 * Update the approval status of a review.
 * @param {number|string} id
 * @param {boolean} approved
 * @returns {Object|undefined}
 */
function updateReviewApproval(id, approved) {
  const review = getReviewById(id);

  if (!review) {
    return undefined;
  }

  review.approved = approved;
  return review;
}

/**
 * Get all approved reviews for a specific listing.
 * @param {string} listing
 * @returns {Array}
 */
function getApprovedReviewsByListing(listing) {
  return mockReviews
    .filter((r) => r.approved && r.listingName === listing)
    .map((r) => ({
      ...r,
      overallRating: calculateAverageRating(r),
    }));
}

module.exports = {
  getProperties,
  getFilteredReviews,
  getReviewById,
  updateReviewApproval,
  getApprovedReviewsByListing,
};

