# API Usage Examples

## Base URL

```
http://localhost:3000
```

## 1. Get All Properties

**Endpoint:**

```
GET /api/properties
```

**Example Request:**

```bash
curl http://localhost:3000/api/properties
```

**Example Response:**

```json
{
  "status": "success",
  "result": [
    {
      "name": "2B N1 A - 29 Shoreditch Heights",
      "reviewCount": 6,
      "avgRating": 7.666666666666667
    },
    {
      "name": "1B Studio - Kings Cross Central",
      "reviewCount": 2,
      "avgRating": 8.5
    },
    {
      "name": "2B Penthouse - Camden Lock View",
      "reviewCount": 2,
      "avgRating": 7.5
    }
  ]
}
```

## 2. Get All Reviews

**Endpoint:**

```
GET /api/reviews/hostaway
```

**Example Request:**

```bash
curl http://localhost:3000/api/reviews/hostaway
```

**Example Response:**

```json
{
  "status": "success",
  "result": [
    {
      "id": 7454,
      "type": "guest-to-host",
      "status": "published",
      "rating": 9,
      "publicReview": "Amazing stay in the heart of Shoreditch!...",
      "reviewCategory": [
        { "category": "cleanliness", "rating": 9 },
        { "category": "communication", "rating": 10 }
      ],
      "submittedAt": "2024-11-01 14:30:22",
      "guestName": "Emma Richardson",
      "listingName": "2B N1 A - 29 Shoreditch Heights",
      "channel": "Airbnb",
      "approved": true,
      "overallRating": 9.3,
      "date": "2024-11-01T14:30:22.000Z"
    }
  ]
}
```

## 3. Filter Reviews by Property

**Endpoint:**

```
GET /api/reviews/hostaway?listing=PROPERTY_NAME
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?listing=2B%20N1%20A%20-%2029%20Shoreditch%20Heights"
```

**Example Response:**
Returns only reviews for that property.

## 4. Filter Reviews by Channel

**Endpoint:**

```
GET /api/reviews/hostaway?channel=CHANNEL_NAME
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?channel=Airbnb"
```

**Supported Channels:**

- Airbnb
- Booking.com
- Vrbo

## 5. Filter Reviews by Type

**Endpoint:**

```
GET /api/reviews/hostaway?type=TYPE
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?type=guest-to-host"
```

**Supported Types:**

- guest-to-host
- host-to-guest

## 6. Filter by Minimum Rating

**Endpoint:**

```
GET /api/reviews/hostaway?minRating=RATING
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?minRating=8"
```

Returns only reviews with overall rating >= 8

## 7. Filter by Maximum Rating

**Endpoint:**

```
GET /api/reviews/hostaway?maxRating=RATING
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?maxRating=7"
```

Returns only reviews with overall rating <= 7

## 8. Filter by Date Range

**Endpoint:**

```
GET /api/reviews/hostaway?startDate=DATE&endDate=DATE
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?startDate=2024-10-01&endDate=2024-10-31"
```

Format: YYYY-MM-DD

## 9. Sort Reviews

**Endpoint:**

```
GET /api/reviews/hostaway?sortBy=FIELD&sortOrder=ORDER
```

**Example Requests:**

```bash
# By date, newest first (default)
curl "http://localhost:3000/api/reviews/hostaway?sortBy=date&sortOrder=desc"

# By rating, highest first
curl "http://localhost:3000/api/reviews/hostaway?sortBy=rating&sortOrder=desc"

# By date, oldest first
curl "http://localhost:3000/api/reviews/hostaway?sortBy=date&sortOrder=asc"
```

**sortBy Options:**

- date (default)
- rating

**sortOrder Options:**

- desc (default) - descending
- asc - ascending

## 10. Combine Multiple Filters

**Endpoint:**

```
GET /api/reviews/hostaway?listing=X&channel=Y&minRating=Z&sortBy=rating&sortOrder=asc
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/hostaway?listing=2B%20N1%20A&channel=Airbnb&minRating=8&sortBy=rating&sortOrder=asc"
```

Returns Airbnb reviews for that property with rating >= 8, sorted by rating ascending.

## 11. Get Single Review

**Endpoint:**

```
GET /api/reviews/:id
```

**Example Request:**

```bash
curl http://localhost:3000/api/reviews/7454
```

**Example Response:**

```json
{
  "status": "success",
  "result": {
    "id": 7454,
    "type": "guest-to-host",
    "guestName": "Emma Richardson",
    "publicReview": "Amazing stay...",
    "overallRating": 9.3,
    "approved": true
  }
}
```

## 12. Get Non-Existent Review

**Endpoint:**

```
GET /api/reviews/:id
```

**Example Request:**

```bash
curl http://localhost:3000/api/reviews/99999
```

**Example Response:**

```json
{
  "status": "error",
  "message": "Review not found"
}
```

HTTP Status: 404

## 13. Approve a Review

**Endpoint:**

```
PATCH /api/reviews/:id/approve
```

**Request Headers:**

```
Content-Type: application/json
```

**Request Body:**

```json
{
  "approved": true
}
```

**Example Request:**

```bash
curl -X PATCH http://localhost:3000/api/reviews/7454 \
  -H "Content-Type: application/json" \
  -d '{"approved": true}'
```

**Example Response:**

```json
{
  "status": "success",
  "result": {
    "id": 7454,
    "approved": true,
    "guestName": "Emma Richardson",
    "listingName": "2B N1 A - 29 Shoreditch Heights"
  }
}
```

## 14. Disapprove a Review

**Endpoint:**

```
PATCH /api/reviews/:id/approve
```

**Request Body:**

```json
{
  "approved": false
}
```

**Example Request:**

```bash
curl -X PATCH http://localhost:3000/api/reviews/7454 \
  -H "Content-Type: application/json" \
  -d '{"approved": false}'
```

## 15. Get Approved Reviews Only

**Endpoint:**

```
GET /api/reviews/approved/:listing
```

**Example Request:**

```bash
curl "http://localhost:3000/api/reviews/approved/2B%20N1%20A%20-%2029%20Shoreditch%20Heights"
```

**Example Response:**

```json
{
  "status": "success",
  "result": [
    {
      "id": 7454,
      "guestName": "Emma Richardson",
      "publicReview": "Amazing stay...",
      "overallRating": 9.3,
      "approved": true
    },
    {
      "id": 7456,
      "guestName": "Sarah Johnson",
      "publicReview": "Absolutely perfect!...",
      "overallRating": 10,
      "approved": true
    }
  ]
}
```

## Response Format

### Success Response

```json
{
  "status": "success",
  "result": [] // Can be object or array
}
```

### Error Response

```json
{
  "status": "error",
  "message": "Error description"
}
```

## HTTP Status Codes

| Code | Meaning      | Example                       |
| ---- | ------------ | ----------------------------- |
| 200  | OK           | Review retrieved successfully |
| 404  | Not Found    | Review ID doesn't exist       |
| 500  | Server Error | Unexpected server error       |

## Query Parameter Examples

### Filter by Property (URL Encoded)

```
2B N1 A - 29 Shoreditch Heights
↓
2B%20N1%20A%20-%2029%20Shoreditch%20Heights
```

### Combine Filters

```
?listing=Shoreditch&channel=Airbnb&minRating=8
```

## Testing with JavaScript

```javascript
// Fetch all reviews
const response = await fetch("http://localhost:3000/api/reviews/hostaway");
const data = await response.json();
console.log(data.result);

// Fetch filtered reviews
const filtered = await fetch(
  "http://localhost:3000/api/reviews/hostaway?channel=Airbnb&minRating=8",
);
const reviews = await filtered.json();

// Approve a review
const approve = await fetch("http://localhost:3000/api/reviews/7454/approve", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ approved: true }),
});
const updated = await approve.json();
```

## Testing with cURL

```bash
# Get properties
curl http://localhost:3000/api/properties

# Get all reviews
curl http://localhost:3000/api/reviews/hostaway

# Filter by rating
curl "http://localhost:3000/api/reviews/hostaway?minRating=9"

# Approve review
curl -X PATCH http://localhost:3000/api/reviews/7454 \
  -H "Content-Type: application/json" \
  -d '{"approved": true}'
```

## Performance Notes

- All filtering is done server-side
- Responses are instant (in-memory data)
- No database queries currently
- Suitable for datasets up to ~100K reviews
- Add pagination for larger datasets

## Pagination (Future Enhancement)

For production with large datasets:

```
GET /api/reviews/hostaway?page=1&limit=20
```

## API Rate Limiting (Future Enhancement)

When deploying to production:

```
Headers:
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1699999999
```
