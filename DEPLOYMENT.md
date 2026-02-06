# 🚀 Deployment Guide

Complete guide to deploy your portfolio to production.

## Prerequisites

- [ ] GitHub account
- [ ] Vercel account (free tier available)
- [ ] All content customized
- [ ] Tested locally
- [ ] Resume PDF added

## Option 1: Deploy to Vercel (Recommended)

### Method A: GitHub Integration (Easiest)

1. **Push to GitHub**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial portfolio commit"

# Create GitHub repository
# Go to github.com and create new repository

# Add remote
git remote add origin https://github.com/yourusername/portfolio.git

# Push
git branch -M main
git push -u origin main
```

2. **Deploy on Vercel**

- Go to [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your GitHub repository
- Vercel auto-detects Next.js
- Click "Deploy"
- Done! Your site is live

3. **Custom Domain (Optional)**

- In Vercel dashboard, go to Settings → Domains
- Add your custom domain
- Follow DNS configuration instructions
- SSL is automatic

### Method B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

## Option 2: Deploy to Netlify

1. **Build your project**

```bash
npm run build
```

2. **Install Netlify CLI**

```bash
npm install -g netlify-cli
```

3. **Deploy**

```bash
netlify login
netlify init
netlify deploy --prod
```

4. **Or use Netlify Dashboard**

- Go to [netlify.com](https://netlify.com)
- Drag and drop your `.next` folder
- Or connect GitHub repository

## Option 3: Deploy to GitHub Pages

**Note**: GitHub Pages doesn't support Next.js server features. Better to use Vercel.

1. **Install gh-pages**

```bash
npm install --save-dev gh-pages
```

2. **Update package.json**

```json
{
  "scripts": {
    "deploy": "next build && next export && gh-pages -d out"
  }
}
```

3. **Deploy**

```bash
npm run deploy
```

## Option 4: Self-Hosted VPS

### Using Docker

1. **Create Dockerfile**

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

2. **Build and run**

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

### Using PM2

```bash
# Install PM2
npm install -g pm2

# Build
npm run build

# Start with PM2
pm2 start npm --name "portfolio" -- start

# Save PM2 config
pm2 save
pm2 startup
```

## Pre-Deployment Checklist

### Content Review

- [ ] All personal information updated
- [ ] Projects section complete
- [ ] Experience section accurate
- [ ] Contact information correct
- [ ] Resume PDF uploaded
- [ ] All links working
- [ ] No placeholder text remaining

### Technical Checks

- [ ] `npm run build` successful
- [ ] No console errors
- [ ] All images optimized
- [ ] Meta tags updated
- [ ] Favicon added
- [ ] robots.txt configured
- [ ] sitemap.xml added (optional)

### Performance

- [ ] Lighthouse score > 90
- [ ] Images properly sized
- [ ] Fonts optimized
- [ ] No unused dependencies

### Testing

- [ ] Desktop browser testing
- [ ] Mobile responsive testing
- [ ] Dark/light theme working
- [ ] All animations smooth
- [ ] Contact form working
- [ ] Navigation smooth scrolling

### SEO

- [ ] Meta title unique
- [ ] Meta description compelling
- [ ] Open Graph tags added
- [ ] Twitter Card tags added
- [ ] Structured data (optional)

## Post-Deployment

### 1. Verify Deployment

- [ ] Visit deployed URL
- [ ] Test all sections
- [ ] Check mobile version
- [ ] Test theme toggle
- [ ] Verify all links
- [ ] Test contact form

### 2. Set Up Analytics

**Google Analytics 4**

```typescript
// Add to app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

<GoogleAnalytics gaId="G-XXXXXXXXXX" />
```

**Vercel Analytics**

```bash
npm install @vercel/analytics
```

```typescript
// Add to app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

<Analytics />
```

### 3. Monitor Performance

- Set up Vercel Analytics
- Check Google Search Console
- Monitor Core Web Vitals
- Track user behavior

### 4. Set Up Continuous Deployment

With Vercel + GitHub:
- Push to `main` → auto-deploys to production
- Push to other branches → preview deployments
- Pull requests → automatic preview links

## Custom Domain Setup

### For Vercel

1. **Add domain in Vercel**
   - Dashboard → Settings → Domains
   - Add your domain

2. **Configure DNS**

**Using Vercel nameservers:**
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

**Using your own DNS:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

3. **SSL Certificate**
   - Automatic via Let's Encrypt
   - Usually takes 30-60 seconds

### For Netlify

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site.netlify.app
```

## Environment Variables

### Vercel

1. Dashboard → Settings → Environment Variables
2. Add variables:

```
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=your@email.com
```

3. Redeploy to apply

### Local Development

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Images Not Loading

- Check image paths (use `/` for public folder)
- Optimize image sizes
- Use Next.js Image component

### Styles Not Applied

- Clear browser cache
- Check Tailwind config
- Verify CSS imports

### Theme Toggle Not Working

- Check localStorage in browser
- Verify next-themes setup
- Clear site data and reload

## Maintenance

### Regular Updates

```bash
# Update dependencies
npm update

# Check for outdated packages
npm outdated

# Update Next.js
npm install next@latest
```

### Content Updates

1. Update content in components
2. Commit changes
3. Push to GitHub
4. Vercel auto-deploys

### Monitoring

- Check Vercel Analytics weekly
- Review error logs
- Monitor performance metrics
- Update content regularly

## Security

### Headers Configuration

Create `next.config.js`:

```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

### HTTPS Enforcement

- Vercel enforces HTTPS by default
- No additional configuration needed

## Backup

### Code Backup

- Always use Git
- Push to GitHub regularly
- Consider private repository

### Content Backup

- Export project data
- Keep resume in cloud storage
- Document all changes

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Deployment Issues**: Check Vercel deployment logs

---

## Quick Deploy Commands

```bash
# Build locally
npm run build

# Test production build
npm start

# Deploy to Vercel
vercel --prod

# Deploy to Netlify
netlify deploy --prod
```

---

**Congratulations! Your portfolio is live! 🎉**

Share it on:
- LinkedIn profile
- GitHub README
- Twitter/X bio
- Email signature
- Business cards
