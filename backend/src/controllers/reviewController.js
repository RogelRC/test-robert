const {
  getProperties,
  getFilteredReviews,
  getReviewById,
  updateReviewApproval,
  getApprovedReviewsByListing,
} = require("../services/reviewService");

const {
  calculateAverageRating,
} = require("../utils/reviewUtils");

/**
 * GET /api/properties
 */
function handleGetProperties(req, res) {
  const properties = getProperties();

  res.json({
    status: "success",
    result: properties,
  });
}

/**
 * GET /api/reviews/hostaway
 */
function handleGetReviews(req, res) {
  const result = getFilteredReviews(req.query);

  res.json({
    status: "success",
    result,
  });
}

/**
 * GET /api/reviews/:id
 */
function handleGetReviewById(req, res) {
  const review = getReviewById(req.params.id);

  if (!review) {
    return res
      .status(404)
      .json({ status: "error", message: "Review not found" });
  }

  return res.json({
    status: "success",
    result: {
      ...review,
      overallRating: calculateAverageRating(review),
    },
  });
}

/**
 * PATCH /api/reviews/:id/approve
 */
function handleUpdateReviewApproval(req, res) {
  const review = updateReviewApproval(req.params.id, req.body.approved);

  if (!review) {
    return res
      .status(404)
      .json({ status: "error", message: "Review not found" });
  }

  return res.json({
    status: "success",
    result: review,
  });
}

/**
 * GET /api/reviews/approved/:listing
 */
function handleGetApprovedReviewsForListing(req, res) {
  const approved = getApprovedReviewsByListing(req.params.listing);

  return res.json({
    status: "success",
    result: approved,
  });
}

module.exports = {
  handleGetProperties,
  handleGetReviews,
  handleGetReviewById,
  handleUpdateReviewApproval,
  handleGetApprovedReviewsForListing,
};

