# Deployment Guide - Flex Living Reviews Dashboard

## Overview

This guide covers deploying the Flex Living Reviews Dashboard to production using Vercel (recommended) or other platforms.

## Option 1: Vercel Deployment (Recommended)

### Prerequisites

- GitHub account with the repository pushed
- Vercel account (free tier available)

### Backend Deployment (Vercel)

1. **Push code to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy Backend**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Set Root Directory to `backend`
   - Keep other settings default
   - Deploy
   - Note the deployment URL (e.g., `https://your-backend.vercel.app`)

3. **Environment Variables**
   - Add to Vercel dashboard: `PORT=3000`

### Frontend Deployment (Vercel)

1. **Deploy Frontend**
   - Click "New Project" again
   - Select your GitHub repository
   - Set Root Directory to `frontend`
   - Add Environment Variable:
     - `VITE_API_URL`: `https://your-backend.vercel.app` (from backend deployment)
   - Deploy

2. **Post-Deployment**
   - Vercel provides a production URL (e.g., `https://your-frontend.vercel.app`)
   - Frontend automatically connects to your backend API

## Option 2: Railway Deployment

### Backend (Railway)

1. **Create Railway Project**
   - Go to [railway.app](https://railway.app)
   - Click "Create a new project"
   - Select "GitHub repo" and connect your repository
   - Select your repo

2. **Configure**
   - Go to Variables tab
   - Add: `PORT=3000`, `NODE_ENV=production`
   - Set Root Directory to `backend`

3. **Deploy**
   - Railway automatically deploys on push
   - Get the public URL from Deployments

### Frontend (Railway)

1. **Create Another Railway Project** for frontend
2. **Configure**
   - Add environment variable: `VITE_API_URL=[backend-url]`
   - Set Root Directory to `frontend`
   - Set Build Command: `npm run build`
   - Set Start Command: `npm run preview`

3. **Deploy**
   - Railway handles deployment automatically

## Option 3: Heroku (Legacy but Still Works)

### Backend

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

## Environment Variables Checklist

### Backend (.env or hosting platform)

```
PORT=3000
NODE_ENV=production
```

### Frontend (.env.local or hosting platform)

```
VITE_API_URL=https://your-backend-url.com
```

## Post-Deployment Testing

### Test API Endpoints

```bash
# Get properties
curl https://your-backend.vercel.app/api/properties

# Get reviews
curl https://your-backend.vercel.app/api/reviews/hostaway

# Check health
curl https://your-backend.vercel.app/
```

### Test Frontend

1. Open deployed frontend URL
2. Verify dashboard loads
3. Test filtering and sorting
4. Test review approval
5. Navigate to property page
6. Check responsive design on mobile

## Monitoring

### Vercel

- Dashboard shows deployment history
- Real-time logs available
- Automatic rollback on failure

### Railway

- Deployment logs in dashboard
- Metrics and analytics included
- Automatic restarts on crashes

## Scaling Considerations

**Current Setup (Mock Data)**

- Handles 100+ concurrent users
- ~11KB request payload
- No database bottleneck

**For Production (with Database)**

- Add caching (Redis)
- Implement database indexing
- Use CDN for static assets
- Consider API rate limiting

## Troubleshooting

### CORS Errors

- Verify backend CORS middleware is enabled
- Check frontend API_URL is correct
- Ensure backend is public (not private IP)

### 404 Reviews Not Found

- Check mock data is loaded on backend
- Verify API routes are correct
- Check backend is running

### Build Failures

- Ensure `package.json` has all dependencies
- Check Node.js version compatibility (16+)
- Review build logs in hosting dashboard

### Slow Performance

- Enable gzip compression
- Optimize images (currently none)
- Consider database indexes for large datasets
- Use caching headers

## Domain Setup (Optional)

### Vercel

1. Go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Railway

1. In Settings, enable custom domain
2. Update DNS CNAME records

## SSL/HTTPS

Both Vercel and Railway provide free SSL certificates automatically.

## Maintenance

- Monitor error logs weekly
- Review performance metrics monthly
- Update dependencies quarterly
- Test backup/recovery procedures
- Plan for data persistence (add database)

## Cost Estimates (2024)

| Service | Free Tier      | Paid Tier |
| ------- | -------------- | --------- |
| Vercel  | ✓ Sufficient   | $20/mo    |
| Railway | ✓ Limited      | $5/mo     |
| Heroku  | ✗ Discontinued | N/A       |

## Next Steps for Production

1. **Add Database**
   - MongoDB (simple)
   - PostgreSQL (powerful)
   - Supabase (Postgres + Auth)

2. **Add Authentication**
   - Manager login system
   - Role-based access
   - Session management

3. **Add Monitoring**
   - Error tracking (Sentry)
   - Analytics (Vercel Analytics)
   - Uptime monitoring

4. **Connect Real API**
   - Hostaway API integration
   - Google Reviews API
   - Webhook handlers

5. **Backup & Recovery**
   - Database backups
   - Review export functionality
   - Disaster recovery plan
