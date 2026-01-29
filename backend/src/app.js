const express = require("express");
const cors = require("cors");

const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

// Core middleware
app.use(cors());
app.use(express.json());

// Health check / root route
app.get("/", (req, res) => {
  res.json({ message: "Flex Living Reviews Dashboard API" });
});

// API routes
app.use("/api", reviewRoutes);

module.exports = app;

