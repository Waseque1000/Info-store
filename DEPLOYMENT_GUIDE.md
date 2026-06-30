# CloudStore Deployment Guide

This guide covers deploying your CloudStore application to production environments.

## Prerequisites

Before deploying, ensure you have:

1. ✅ Firebase project set up with Authentication and Storage
2. ✅ MongoDB database (Atlas recommended for production)
3. ✅ All environment variables configured
4. ✅ Domain name (if using custom domain)

## Deploy to Vercel (Recommended)

Vercel provides the best experience for Next.js applications with automatic deployments, edge functions, and global CDN.

### Step 1: Prepare Your Repository

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/cloud-storage-app.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy the application**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? `Y`
   - Which scope? Select your account
   - Link to existing project? `N`
   - What's your project's name? `cloud-storage-app`
   - In which directory is your code located? `./`

### Step 3: Configure Environment Variables

1. Go to your project in [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to **Settings** > **Environment Variables**
3. Add all variables from your `.env.local`:

   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   MONGODB_URI=your_mongodb_atlas_uri
   NEXTAUTH_URL=https://your-app.vercel.app
   NEXTAUTH_SECRET=your_production_secret
   ```

4. **Redeploy** after adding environment variables:
   ```bash
   vercel --prod
   ```

### Step 4: Configure Firebase for Production

1. **Add production domain to Firebase:**
   - Go to Firebase Console > Authentication > Settings
   - Add your Vercel domain to **Authorized domains**
   - Example: `your-app.vercel.app`

2. **Update Firebase Storage rules** (if needed):
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /groups/{groupId}/{fileId} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

### Step 5: Configure MongoDB Atlas

1. **Update Network Access:**
   - Go to MongoDB Atlas > Network Access
   - Add `0.0.0.0/0` to allow connections from anywhere
   - Or add specific Vercel IP ranges

2. **Verify Connection String:**
   - Ensure your `MONGODB_URI` includes the correct credentials
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/cloudstorage`

## Deploy to Other Platforms

### Netlify

1. **Build command:** `npm run build`
2. **Publish directory:** `.next`
3. **Environment variables:** Add all from `.env.local`
4. **Netlify.toml configuration:**
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

### Railway

1. **Connect GitHub repository**
2. **Add environment variables**
3. **Deploy automatically on push**

```bash
# Railway CLI deployment
npm install -g @railway/cli
railway login
railway init
railway add
railway deploy
```

### DigitalOcean App Platform

1. **Create new app from GitHub**
2. **Configure build settings:**
   - Build command: `npm run build`
   - Output directory: `.next`
3. **Add environment variables**
4. **Deploy**

## Production Checklist

### Security

- [ ] Use strong `NEXTAUTH_SECRET` (generate with `openssl rand -base64 32`)
- [ ] Restrict Firebase Storage rules
- [ ] Configure MongoDB network access properly
- [ ] Use HTTPS for all domains
- [ ] Enable CORS if needed

### Performance

- [ ] Optimize images (use Next.js Image component)
- [ ] Enable caching headers
- [ ] Configure CDN
- [ ] Monitor bundle size
- [ ] Set up error tracking (Sentry)

### Monitoring

- [ ] Set up application monitoring
- [ ] Configure log aggregation
- [ ] Monitor database performance
- [ ] Set up uptime monitoring
- [ ] Track user analytics

### Backup

- [ ] Set up MongoDB backups
- [ ] Firebase Storage backup strategy
- [ ] Regular database exports
- [ ] Code repository backup

## Environment-Specific Configuration

### Development
```env
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/cloudstorage
```

### Staging
```env
NEXTAUTH_URL=https://your-app-staging.vercel.app
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/cloudstorage-staging
```

### Production
```env
NEXTAUTH_URL=https://your-app.vercel.app
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/cloudstorage
```

## Custom Domain Setup

### Vercel Custom Domain

1. **Add domain in Vercel Dashboard:**
   - Go to Project Settings > Domains
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Update Firebase settings:**
   - Add custom domain to Firebase authorized domains

3. **Update environment variables:**
   ```env
   NEXTAUTH_URL=https://yourdomain.com
   ```

### SSL Certificate

Vercel automatically provides SSL certificates for all domains. For other platforms:

- Use Let's Encrypt for free SSL
- Configure SSL termination
- Redirect HTTP to HTTPS

## Troubleshooting

### Common Issues

1. **Firebase Auth not working:**
   - Verify authorized domains
   - Check API keys
   - Ensure HTTPS in production

2. **MongoDB connection failed:**
   - Verify connection string
   - Check network access settings
   - Ensure database exists

3. **File upload issues:**
   - Check Firebase Storage rules
   - Verify CORS configuration
   - Check file size limits

4. **Environment variables not loaded:**
   - Restart application after adding variables
   - Verify variable names (case-sensitive)
   - Check for typos in values

### Debug Commands

```bash
# Check build locally
npm run build
npm run start

# Verify environment variables
vercel env ls

# View deployment logs
vercel logs

# Test production build locally
npm run build && npm run start
```

## Scaling Considerations

### Database
- Use MongoDB Atlas with appropriate cluster size
- Implement database indexing
- Monitor query performance
- Consider read replicas for high traffic

### Storage
- Firebase Storage auto-scales
- Implement CDN for better performance
- Consider file compression
- Monitor storage usage and costs

### Caching
- Enable Next.js static generation where possible
- Use Vercel Edge Caching
- Implement client-side caching
- Consider Redis for session storage

## Support

For deployment issues:

1. Check platform-specific documentation
2. Review application logs
3. Test locally first
4. Check environment variable configuration
5. Verify external service connectivity

## Cost Optimization

### Firebase
- Monitor storage and bandwidth usage
- Implement file cleanup policies
- Use appropriate storage classes

### MongoDB Atlas
- Choose right cluster size
- Monitor connection pool usage
- Implement data archiving

### Vercel
- Optimize bundle size
- Use static generation when possible
- Monitor function execution time
- Consider Pro plan for high traffic