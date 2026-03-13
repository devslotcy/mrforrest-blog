# Production Deployment Checklist

Complete all items before deploying to production.

## 🔴 CRITICAL (Must Complete)

### Security
- [ ] **Change admin credentials** (see [SECURITY-CHECKLIST.md](SECURITY-CHECKLIST.md))
- [ ] **Generate secure NEXTAUTH_SECRET** (`openssl rand -base64 32`)
- [ ] **Verify .env.local is in .gitignore**
- [ ] **Test that default password ("changeme") no longer works**

### Content
- [ ] **Verify all page content exists** in `/data/pages/`:
  - [ ] home.json
  - [ ] about.json
  - [ ] domains.json
  - [ ] itza.json
  - [ ] contact.json
- [ ] **Update contact information** in contact.json (email, social links)
- [ ] **Review About page** for accuracy
- [ ] **Verify ITZA/Blocacop content** is finalized

### SEO & Assets
- [ ] **Create Open Graph image** at `/public/og-image.png` (1200x630px)
- [ ] **Create favicon files**:
  - [ ] /public/favicon.ico
  - [ ] /public/apple-touch-icon.png
  - [ ] /public/icon-192.png (for PWA)
  - [ ] /public/icon-512.png (for PWA)
- [ ] **Set up Google Search Console**
  - [ ] Add property for mhforrest.com
  - [ ] Get verification code
  - [ ] Add to `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` env var
- [ ] **Submit sitemap** to Google Search Console (https://mhforrest.com/sitemap.xml)

## 🟡 HIGH PRIORITY (Strongly Recommended)

### Analytics & Monitoring
- [ ] **Add analytics** (Plausible, Fathom, or privacy-respecting alternative)
- [ ] **Set up error monitoring** (Sentry, LogRocket, or similar)
- [ ] **Configure uptime monitoring** (UptimeRobot, Pingdom, or similar)

### Performance
- [ ] **Run Lighthouse audit** (aim for 90+ on all scores)
- [ ] **Test mobile performance** on real devices
- [ ] **Optimize images** if any are added beyond current content
- [ ] **Verify build completes** without errors (`npm run build`)

### Content Review
- [ ] **Proofread all static pages** (typos, grammar, clarity)
- [ ] **Review all thinking pieces** for publication readiness
- [ ] **Verify all external links work**
- [ ] **Check social media links** in footer are correct

### Testing
- [ ] **Test all navigation links** (header, footer, internal)
- [ ] **Test lens filtering** on /thinking page
- [ ] **Test individual thinking piece pages**
- [ ] **Test admin login** with new credentials
- [ ] **Test admin panel** (create, edit, delete thinking pieces)
- [ ] **Test responsive design** (mobile, tablet, desktop)
- [ ] **Test on multiple browsers** (Chrome, Firefox, Safari, Edge)

## 🟢 NICE TO HAVE (Optional)

### Enhancements
- [ ] Add RSS feed for thinking pieces
- [ ] Add print stylesheet for thinking pieces
- [ ] Add reading time estimates
- [ ] Add "Last updated" dates to static pages
- [ ] Create custom 404 page
- [ ] Add newsletter signup (if desired)

### Social
- [ ] Create social media accounts if not already done:
  - [ ] LinkedIn: linkedin.com/in/mhforrest
  - [ ] Twitter/X: @mhforrest
- [ ] Prepare announcement post for launch
- [ ] Update LinkedIn profile to link to site
- [ ] Share first thinking piece on social media

### Domain & Hosting
- [ ] **Verify domain DNS** points to hosting provider
- [ ] **Configure custom domain** in Vercel/hosting platform
- [ ] **Enable HTTPS** (automatic on Vercel)
- [ ] **Test www redirect** (www.mhforrest.com → mhforrest.com)

## 🚀 Deployment Steps (Vercel)

### 1. Pre-Deploy

```bash
# Ensure you're on main branch
git checkout main

# Pull latest
git pull origin main

# Install dependencies
npm install

# Build locally to catch errors
npm run build

# If build succeeds, continue
```

### 2. Environment Variables

In Vercel dashboard, add:

```
NEXTAUTH_SECRET=[your-generated-secret]
NEXTAUTH_URL=https://mhforrest.com
ADMIN_EMAIL=[your-real-email]
ADMIN_PASSWORD=[your-secure-password]
NEXT_PUBLIC_SITE_URL=https://mhforrest.com
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=[your-code-after-setup]
```

### 3. Deploy

```bash
# Commit any final changes
git add .
git commit -m "Production ready"
git push origin main

# Vercel will auto-deploy from main branch
# Or manually deploy via Vercel dashboard
```

### 4. Post-Deploy

```bash
# Visit site
open https://mhforrest.com

# Verify:
# - Homepage loads
# - All navigation works
# - Thinking pieces display correctly
# - Admin login works with NEW credentials
# - Admin login FAILS with old credentials
```

### 5. Initialize Admin User in Production

**Important**: After first deploy, admin user may not exist.

**Option A**: Via admin panel
- Visit /admin/login
- System may auto-create admin from env vars

**Option B**: Via script (if needed)
- SSH into server or use Vercel CLI
- Run: `npm run setup-admin`

### 6. Submit to Search Engines

```bash
# Google
# - Already done via Search Console sitemap submission

# Bing Webmaster Tools
# - Add site: https://www.bing.com/webmasters
# - Submit sitemap: https://mhforrest.com/sitemap.xml
```

## ✅ Post-Launch Verification

**Within 24 hours**:
- [ ] Test site from different networks (home, mobile data, coffee shop)
- [ ] Check Google Search Console for crawl errors
- [ ] Verify analytics tracking (if installed)
- [ ] Monitor error logs for any issues
- [ ] Share with trusted reviewer for feedback

**Within 1 week**:
- [ ] Check first Google indexing results (`site:mhforrest.com`)
- [ ] Review Web Vitals in Search Console
- [ ] Check for broken links (use online checker)
- [ ] Backup `/data` directory

## 🆘 Rollback Plan

If critical issue discovered post-launch:

```bash
# Option 1: Revert deployment in Vercel dashboard
# - Go to Deployments
# - Find last working deployment
# - Click "Promote to Production"

# Option 2: Git revert
git revert HEAD
git push origin main
# Vercel will auto-deploy reverted version
```

## 📋 Launch Announcement Template

**Social Media**:

> Launching mhforrest.com — a personal portal for long-form thinking on systems, strategy, AI, and execution.
>
> Not a blog. Not a startup. A library.
>
> First pieces live:
> • AI as an Execution Layer
> • Values That Survive Reality
> • Optionality by Design
>
> https://mhforrest.com/thinking

**Email** (if sending to contacts):

> Subject: New site: MHForrest.com
>
> I've launched a personal portal at https://mhforrest.com
>
> It's a structured library of long-form writing on:
> - AI and systems design
> - Off-grid entrepreneurship
> - Intelligent idealism in practice
> - ITZA and music industry infrastructure
>
> First three pieces are live. More to come.
>
> Worth a read if you're interested in practical systems thinking.
>
> — MH

---

**Complete all CRITICAL items before deployment. Do not skip security checks.**
