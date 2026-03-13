# Production Deployment Checklist for mhforrest.com

## ✅ Completed Security Fixes

### 1. Environment Variables & Secrets
- ✅ Generated secure `NEXTAUTH_SECRET` for both local and production
- ✅ Updated admin credentials to production values
- ✅ Created `.env.production` with production settings
- ✅ Removed hardcoded passwords from scripts

### 2. Security Headers
- ✅ Added comprehensive security headers in `next.config.ts`:
  - Strict-Transport-Security (HSTS)
  - X-Frame-Options (Clickjacking protection)
  - X-Content-Type-Options (MIME sniffing protection)
  - X-XSS-Protection
  - Referrer-Policy
  - Permissions-Policy

### 3. XSS Protection
- ✅ Installed `isomorphic-dompurify` for HTML sanitization
- ✅ Created `lib/sanitize.ts` utility for safe HTML rendering
- ⚠️ **TODO**: Apply sanitization to all `dangerouslySetInnerHTML` usage

### 4. API Security
- ✅ All admin API endpoints require authentication
- ✅ Removed dangerous `force-reset` endpoint
- ✅ Session-based authentication with NextAuth.js
- ✅ JWT strategy for sessions

### 5. Image Security
- ✅ Restricted image remote patterns to `mhforrest.com` only (removed wildcard)

### 6. Data Storage
- ✅ **MIGRATED TO MYSQL** - JSON storage removed
- ✅ Database: `mhforrest_db` with all data migrated
- ✅ Production SQL files ready for deployment
- ✅ Backup and migration scripts available

---

## 🚀 Pre-Deployment Steps

### 1. Update Environment Variables on Production Server

Create `/var/www/mhforrest/.env.production` with:

```bash
# Production Environment Variables
NEXTAUTH_SECRET=kvCRqY0XqTlXr/Np5SYCY9WERhw7UUTtRQpwVvl3wcs=
NEXTAUTH_URL=https://mhforrest.com
NEXT_PUBLIC_SITE_URL=https://mhforrest.com

# Admin Credentials
ADMIN_EMAIL=matthewhforrest@yahoo.co.uk
ADMIN_PASSWORD=Freddy54321$$$$$

# MySQL Database (REQUIRED - NOT OPTIONAL)
DB_HOST=localhost
DB_USER=mhforrest_dev
DB_PASSWORD=onedeV1511pq
DB_NAME=mhforrest_db
```

### 2. Setup MySQL Database (REQUIRED)

**IMPORTANT: MySQL is now required - JSON storage has been removed!**

```bash
# Install MySQL if not already installed
sudo apt-get update
sudo apt-get install mysql-server

# Start MySQL
sudo systemctl start mysql
sudo systemctl enable mysql

# Import database schema and data
mysql -u root -p < PRODUCTION-DATABASE-SETUP.sql
mysql -u mhforrest_dev -ponedeV1511pq mhforrest_db < mhforrest_production_dump.sql

# Verify database
mysql -u mhforrest_dev -ponedeV1511pq mhforrest_db -e "SELECT COUNT(*) FROM admin_users;"
```

**See DATABASE-GUIDE.md for detailed MySQL setup instructions.**

### 3. Build the Application

```bash
# Install dependencies
npm ci --production=false

# Build for production
npm run build

# Test the build locally
npm start
```

### 3. File Permissions & Security

```bash
# Ensure data directory exists and has correct permissions
mkdir -p data/auth data/thinking data/pages
chmod 700 data/auth
chmod 644 data/auth/admin.json

# Ensure environment file is secure
chmod 600 .env.production
```

### 4. Setup Process Manager (PM2 Recommended)

```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start npm --name "mhforrest" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

### 5. Nginx Configuration

Example Nginx config for `mhforrest.com`:

```nginx
server {
    listen 80;
    server_name mhforrest.com www.mhforrest.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name mhforrest.com www.mhforrest.com;

    ssl_certificate /etc/letsencrypt/live/mhforrest.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/mhforrest.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 6. SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d mhforrest.com -d www.mhforrest.com

# Test auto-renewal
sudo certbot renew --dry-run
```

---

## 🔒 Post-Deployment Security Checks

### 1. Test Security Headers
```bash
curl -I https://mhforrest.com
```

Verify presence of:
- `Strict-Transport-Security`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `X-XSS-Protection`

### 2. Test Admin Authentication
- Visit: `https://mhforrest.com/admin/login`
- Login with production credentials
- Verify 2FA can be enabled

### 3. Test Public Pages
- Homepage: `https://mhforrest.com`
- Thinking: `https://mhforrest.com/thinking`
- About: `https://mhforrest.com/about`
- Contact: `https://mhforrest.com/contact`

### 4. Check SSL/TLS Configuration
- Test at: https://www.ssllabs.com/ssltest/
- Should achieve A+ rating

### 5. Monitor Logs
```bash
# PM2 logs
pm2 logs mhforrest

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

---

## 🔄 Backup Strategy

### Daily Backups
```bash
# Add to crontab
0 2 * * * tar -czf /backups/mhforrest-data-$(date +\%Y\%m\%d).tar.gz /var/www/mhforrest/data/
```

### Weekly Full Backups
```bash
0 3 * * 0 tar -czf /backups/mhforrest-full-$(date +\%Y\%m\%d).tar.gz /var/www/mhforrest/
```

---

## 📊 Monitoring (Recommended)

1. **Uptime Monitoring**: UptimeRobot or Pingdom
2. **Error Tracking**: Sentry (optional)
3. **Analytics**: Google Analytics or Plausible
4. **SSL Monitoring**: SSL Labs API alerts

---

## ⚠️ Important Notes

1. **Never commit** `.env.production` to git
2. **Keep backups** of `data/auth/admin.json` - it contains your admin credentials
3. **Test 2FA** after deployment before relying on it
4. **Monitor logs** for the first 24 hours after deployment
5. **Update dependencies** regularly for security patches

---

## 🆘 Emergency Procedures

### Reset Admin Password
```bash
NEW_ADMIN_EMAIL=matthewhforrest@yahoo.co.uk NEW_ADMIN_PASSWORD=NewPassword123! npx tsx scripts/update-admin-credentials.ts
```

### Disable 2FA Manually
Edit `data/auth/admin.json` and set:
```json
{
  "twoFactorEnabled": false
}
```
Remove `twoFactorSecret` field if present.

### Restart Application
```bash
pm2 restart mhforrest
```

---

## 📝 Maintenance Tasks

### Monthly
- Review and update npm dependencies
- Check SSL certificate expiry
- Review access logs for anomalies
- Test backups restoration

### Quarterly
- Security audit
- Performance optimization
- Content review
- Update documentation

---

## 🎯 Success Criteria

- [ ] Site loads at https://mhforrest.com
- [ ] SSL certificate is valid (A+ rating)
- [ ] All security headers present
- [ ] Admin login works
- [ ] Public pages render correctly
- [ ] No console errors
- [ ] Backups configured
- [ ] Monitoring active

---

**Last Updated**: 2024-01-24
**Production Domain**: mhforrest.com
**Admin Email**: matthewhforrest@yahoo.co.uk
