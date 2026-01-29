# Flex Living Reviews Dashboard - Documentation

## Overview

A comprehensive reviews management dashboard for Flex Living properties, enabling managers to view, filter, and approve guest reviews for public display.

## Tech Stack

- **Frontend**: React 19.2.0 with Vite 7.2.4
- **Backend**: Express 5.2.1 (Node.js)
- **Styling**: CSS3 with responsive design
- **API**: RESTful architecture with JSON

## Key Features

### 1. Manager Dashboard

- **Property Overview**: View all properties with review counts and average ratings
- **Advanced Filtering**: Filter reviews by:
  - Property/listing name
  - Channel (Airbnb, Booking.com, Vrbo, etc.)
  - Review type (guest-to-host, host-to-guest)
  - Minimum rating (5+, 7+, 8+, 9+)
- **Sorting**: Sort by date or rating (ascending/descending)
- **Review Cards**: Visual representation showing:
  - Guest name and property
  - Overall and category-specific ratings
  - Review text
  - Channel and type badges
  - Approval status

### 2. Review Approval System

- One-click approval/disapproval of reviews
- Visual indication of approved status (green border)
- Only approved reviews appear on public property pages
- Real-time status updates via API

### 3. Property Details Page

- Individual property view with approved reviews only
- Property statistics (average rating, review count)
- Guest review cards with highlights (highly-rated categories)
- Responsive design for mobile viewing

### 4. Data Normalization

- Automatic calculation of overall rating from category ratings
- Consistent date formatting
- Type indicators for different review sources
- Channel categorization

## API Endpoints

### GET `/api/reviews/hostaway`

Fetches and normalizes all reviews with support for filtering and sorting.

**Query Parameters:**

- `listing`: Filter by property name
- `channel`: Filter by review channel
- `type`: Filter by review type (guest-to-host, host-to-guest)
- `minRating`: Minimum overall rating
- `maxRating`: Maximum overall rating
- `startDate`: Filter from date (ISO format)
- `endDate`: Filter to date (ISO format)
- `sortBy`: 'date' or 'rating' (default: 'date')
- `sortOrder`: 'asc' or 'desc' (default: 'desc')

**Response:**

```json
{
  "status": "success",
  "result": [
    {
      "id": 7454,
      "type": "guest-to-host",
      "status": "published",
      "rating": 9,
      "publicReview": "...",
      "reviewCategory": [...],
      "submittedAt": "2024-11-01 14:30:22",
      "guestName": "Emma Richardson",
      "listingName": "2B N1 A - 29 Shoreditch Heights",
      "channel": "Airbnb",
      "approved": true,
      "overallRating": 9.3
    }
  ]
}
```

### GET `/api/properties`

Returns all unique properties with review statistics.

**Response:**

```json
{
  "status": "success",
  "result": [
    {
      "name": "2B N1 A - 29 Shoreditch Heights",
      "reviewCount": 6,
      "avgRating": 7.8
    }
  ]
}
```

### GET `/api/reviews/approved/:listing`

Fetches only approved reviews for a specific property (for public display).

### PATCH `/api/reviews/:id/approve`

Updates approval status of a review.

**Request Body:**

```json
{
  "approved": true
}
```

## Project Structure

```
test-reviews-dashboard/
├── backend/
│   ├── index.js          # Express server with all API routes
│   └── package.json      # Backend dependencies
│
└── frontend/
    ├── src/
    │   ├── App.jsx       # Main app with view routing
    │   ├── App.css       # Global styles
    │   ├── main.jsx      # React entry point
    │   ├── index.css     # Base styles
    │   ├── components/
    │   │   ├── Dashboard.jsx              # Main dashboard
    │   │   ├── ReviewTable.jsx            # Reviews grid
    │   │   ├── ReviewCard.jsx             # Individual review card
    │   │   ├── PropertyStats.jsx          # Statistics cards
    │   │   ├── PropertyPage.jsx           # Property details
    │   │   └── ApprovedReviewsList.jsx    # Approved reviews
    │   └── styles/
    │       ├── Dashboard.css
    │       ├── ReviewTable.css
    │       ├── ReviewCard.css
    │       ├── PropertyStats.css
    │       ├── PropertyPage.css
    │       └── ApprovedReviewsList.css
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## Installation & Setup

### Backend Setup

```bash
cd backend
npm install cors
npm start
```

Server runs on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173`

## Key Design Decisions

1. **Responsive Grid Layout**: Reviews displayed in auto-fit grid that adapts to screen size
2. **Color Coding**:
   - Green (#27ae60): Approved reviews, high ratings
   - Orange (#f39c12): Mid-range ratings (7-8)
   - Red (#e74c3c): Low ratings (below 7)
3. **In-Memory Data**: Mock data stored in backend for fast access (production would use database)
4. **CORS Enabled**: Frontend and backend on different ports require CORS middleware
5. **Normalized Ratings**: Overall rating calculated as average of category ratings for consistency

## Review Data Normalization

The system handles:

- **Overall Rating Calculation**: Average of all category ratings (some reviews have null ratings)
- **Date Parsing**: Converts string dates to Date objects for proper sorting
- **Category Organization**: Groups and displays rating breakdowns
- **Status Filtering**: Only published reviews are shown
- **Channel Mapping**: Identifies review source (platform)

## Google Reviews Integration

Google Reviews integration was explored but requires:

- Google Places API key
- OAuth authentication
- Rate limiting (25,000 requests/day on free tier)
- Requires reviewed location ID

For implementation: Could add a `/api/reviews/google/:placeId` endpoint that fetches from Google Places API when a key is available.

## Future Enhancements

1. Database integration for persistent approval statuses
2. User authentication for managers
3. Email notifications when reviews are submitted
4. Analytics dashboard with trends
5. Automated response templates
6. Review sentiment analysis
7. Google Reviews integration when API key available
8. Export reviews as CSV/PDF
9. Review moderation workflow
10. Review reply system

## Deployment

The app is ready for deployment on:

- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, Vercel Functions

### Deployment Steps

1. Update API_URL in `frontend/src/components/Dashboard.jsx` for production
2. Deploy backend to hosting service
3. Deploy frontend pointing to production API
4. Add environment variables for API URLs

## Performance Notes

- Filtering and sorting done client-side for snappy UX
- Mock data set contains ~11 reviews across 3 properties
- Reviews cached in component state to minimize API calls
- CSS optimized with flexbox and grid
- Images not used (lighter payload)

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Responsive design tested

## Testing Checklist

- [x] Filter by property
- [x] Filter by channel
- [x] Filter by rating
- [x] Sort by date
- [x] Sort by rating
- [x] Approve/disapprove reviews
- [x] Navigate to property details
- [x] View approved reviews only
- [x] Responsive on mobile
