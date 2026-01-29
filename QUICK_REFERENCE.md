# Quick Reference Guide

## Running Locally

### Start Backend (Terminal 1)

```bash
cd backend
npm install  # First time only
npm start
# Server: http://localhost:3000
```

### Start Frontend (Terminal 2)

```bash
cd frontend
npm install  # First time only
npm run dev
# App: http://localhost:5173
```

## Project Structure

```
test-reviews-dashboard/
├── backend/                    # Express API server
│   ├── index.js               # Main server with all routes
│   ├── package.json
│   ├── vercel.json           # Vercel config
│   └── .env.example
│
├── frontend/                   # React app
│   ├── src/
│   │   ├── App.jsx            # Main component
│   │   ├── components/        # React components
│   │   ├── styles/            # CSS files
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── package.json
│   ├── vercel.json
│   └── .env.example
│
├── README.md                   # Quick start
├── DOCUMENTATION.md           # Full documentation
├── DEPLOYMENT.md              # Deployment guide
├── TESTING.md                 # Testing checklist
└── .gitignore
```

## Key Features

| Feature           | File                      | Status     |
| ----------------- | ------------------------- | ---------- |
| Dashboard         | `Dashboard.jsx`           | ✓ Complete |
| Filtering         | `Dashboard.jsx`           | ✓ Complete |
| Sorting           | `Dashboard.jsx`           | ✓ Complete |
| Review Cards      | `ReviewCard.jsx`          | ✓ Complete |
| Approval System   | `ReviewCard.jsx`          | ✓ Complete |
| Property Page     | `PropertyPage.jsx`        | ✓ Complete |
| Approved Reviews  | `ApprovedReviewsList.jsx` | ✓ Complete |
| Responsive Design | CSS files                 | ✓ Complete |
| API Routes        | `backend/index.js`        | ✓ Complete |

## API Endpoints

```
GET    /api/properties                  # All properties
GET    /api/reviews/hostaway            # All reviews (queryable)
GET    /api/reviews/:id                 # Single review
GET    /api/reviews/approved/:listing   # Approved only
PATCH  /api/reviews/:id/approve         # Update approval
```

## Environment Variables

### Frontend

```
VITE_API_URL=http://localhost:3000  # Default: localhost:3000
```

### Backend

```
PORT=3000                            # Default: 3000
NODE_ENV=development                 # Set to 'production' on deploy
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo in Vercel (backend and frontend separately)
3. Set environment variables
4. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for details

## Common Commands

```bash
# Frontend
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint

# Backend
npm start         # Start server
npm install       # Install dependencies
```

## Troubleshooting

### "Cannot find module 'express'"

```bash
cd backend
npm install
```

### "API connection failed"

- Check backend is running on port 3000
- Verify VITE_API_URL in .env.local
- Check for CORS errors in browser console

### "Reviews not loading"

- Ensure backend API is accessible
- Check `http://localhost:3000/api/reviews/hostaway`
- Verify mock data is loaded

### Port already in use

```bash
# Kill process on port 3000 (backend)
lsof -ti:3000 | xargs kill

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill
```

## File Changes from Original

Created:

- `backend/index.js` - Complete API implementation
- `frontend/src/components/` - All React components (6 files)
- `frontend/src/styles/` - All CSS styling (6 files)
- Configuration files (vercel.json, .env.example)
- Documentation files (DOCUMENTATION.md, DEPLOYMENT.md, TESTING.md)

Modified:

- `frontend/src/App.jsx` - Main app router
- `frontend/src/App.css` - Global styles
- `backend/package.json` - Added CORS dependency
- `frontend/package.json` - Verified dependencies

## Testing Checklist

```
✓ Dashboard loads
✓ Reviews display
✓ Filtering works
✓ Sorting works
✓ Approval system works
✓ Property page shows
✓ Responsive on mobile
✓ API endpoints respond
```

Full checklist: [TESTING.md](./TESTING.md)

## Next Steps

1. **Local Testing**: Verify all features work
2. **Deployment**: Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
3. **Production Setup**: Add database and authentication
4. **Monitoring**: Set up error tracking and analytics

## Support Files

- **README.md** - User-friendly overview
- **DOCUMENTATION.md** - Technical deep dive
- **DEPLOYMENT.md** - Production deployment guide
- **TESTING.md** - Quality assurance checklist
- **This file** - Quick reference

## Key URLs (Local Development)

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API: http://localhost:3000/api/

## Stats

| Metric                 | Value |
| ---------------------- | ----- |
| React Components       | 6     |
| CSS Files              | 6     |
| API Routes             | 5     |
| Mock Reviews           | 11    |
| Mock Properties        | 3     |
| Lines of Frontend Code | ~500  |
| Lines of Backend Code  | ~300  |

## License

Flex Living Reviews Dashboard - Assessment Project
