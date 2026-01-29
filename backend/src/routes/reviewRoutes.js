const express = require("express");

const {
  handleGetProperties,
  handleGetReviews,
  handleGetReviewById,
  handleUpdateReviewApproval,
  handleGetApprovedReviewsForListing,
} = require("../controllers/reviewController");

const router = express.Router();

// GET /api/properties
router.get("/properties", handleGetProperties);

// GET /api/reviews/hostaway
router.get("/reviews/hostaway", handleGetReviews);

// GET /api/reviews/:id
router.get("/reviews/:id", handleGetReviewById);

// PATCH /api/reviews/:id/approve
router.patch("/reviews/:id/approve", handleUpdateReviewApproval);

// GET /api/reviews/approved/:listing
router.get("/reviews/approved/:listing", handleGetApprovedReviewsForListing);

module.exports = router;

