# Quick Start Guide - mhforrest.com

## 🎯 Production Credentials

**Live Site**: https://mhforrest.com

**Admin Panel**: https://mhforrest.com/admin/login

**Login Credentials**:
- Email: `matthewhforrest@yahoo.co.uk`
- Password: `Freddy54321$$$$$`

⚠️ **IMPORTANT**: Change these credentials immediately after first login if not already done.

---

## 🚀 Quick Deployment (3 Steps)

### Step 1: Upload Files to Server
```bash
# On your local machine
npm run build

# Upload to server
scp -r .next package.json package-lock.json .env.production public data user@your-server:/var/www/mhforrest/
```

### Step 2: Install & Start on Server
```bash
# SSH into server
ssh user@your-server

# Navigate to project
cd /var/www/mhforrest

# Install dependencies
npm ci --production

# Start with PM2
pm2 start npm --name "mhforrest" -- start
pm2 save
```

### Step 3: Configure Nginx + SSL
```bash
# Install Nginx & Certbot
sudo apt-get install nginx certbot python3-certbot-nginx

# Create Nginx config (see PRODUCTION-DEPLOYMENT.md)
sudo nano /etc/nginx/sites-available/mhforrest.com

# Enable site
sudo ln -s /etc/nginx/sites-available/mhforrest.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Get SSL certificate
sudo certbot --nginx -d mhforrest.com -d www.mhforrest.com
```

**Done!** Your site is live at https://mhforrest.com

---

## 📂 File Structure

```
mhforrest/
├── app/                    # Next.js pages and API routes
│   ├── admin/              # Admin panel (protected)
│   ├── api/                # API endpoints
│   └── (public pages)/     # Public-facing pages
├── components/             # React components
├── lib/                    # Utilities and business logic
│   ├── auth.ts             # Authentication logic
│   ├── storage.ts          # Data storage (JSON)
│   ├── sanitize.ts         # XSS protection
│   └── db/                 # MySQL schema (future)
├── data/                   # JSON data storage
│   ├── auth/               # Admin credentials
│   ├── thinking/           # Blog posts
│   └── pages/              # Static page content
├── public/                 # Static assets
├── scripts/                # Utility scripts
├── .env.production         # Production environment vars (DO NOT COMMIT)
└── next.config.ts          # Next.js configuration
```

---

## 🛠️ Common Tasks

### Update Admin Credentials
```bash
NEW_ADMIN_EMAIL=newemail@example.com NEW_ADMIN_PASSWORD=NewPassword123! npx tsx scripts/update-admin-credentials.ts
```

### Enable 2FA
1. Login to admin panel
2. Go to `/admin/two-factor`
3. Click "Enable 2FA"
4. Scan QR code with Google Authenticator
5. Enter verification code

### Disable 2FA (Emergency)
Edit `data/auth/admin.json`:
```json
{
  "twoFactorEnabled": false
}
```
Remove `twoFactorSecret` field, then restart: `pm2 restart mhforrest`

### View Logs
```bash
pm2 logs mhforrest
```

### Restart Application
```bash
pm2 restart mhforrest
```

### Update Content
Login to admin panel at `/admin` and use the CMS interface.

---

## 🔒 Security Checklist

- ✅ HTTPS enabled with valid SSL certificate
- ✅ Strong NEXTAUTH_SECRET generated
- ✅ Admin password updated from default
- ✅ Security headers configured
- ✅ File permissions set correctly (`chmod 600 .env.production`)
- ✅ Backups configured
- ⚠️ 2FA enabled (recommended but optional)

---

## 🆘 Emergency Procedures

### Site is Down
```bash
# Check if app is running
pm2 status

# Restart
pm2 restart mhforrest

# Check logs
pm2 logs mhforrest --lines 100
```

### Can't Login
```bash
# Reset password via server console
NEW_ADMIN_EMAIL=matthewhforrest@yahoo.co.uk NEW_ADMIN_PASSWORD=NewPassword npx tsx scripts/update-admin-credentials.ts

# Disable 2FA if locked out
# Edit data/auth/admin.json and set twoFactorEnabled: false
```

### SSL Certificate Expired
```bash
sudo certbot renew
sudo systemctl reload nginx
```

---

## 📖 Full Documentation

- **Production Deployment**: See [PRODUCTION-DEPLOYMENT.md](PRODUCTION-DEPLOYMENT.md)
- **Security Report**: See [SECURITY-REPORT.md](SECURITY-REPORT.md)
- **Audit Summary**: See [AUDIT-SUMMARY.md](AUDIT-SUMMARY.md) (if exists)

---

## 📞 Support

For issues or questions:
1. Check logs: `pm2 logs mhforrest`
2. Review documentation in this repo
3. Check Nginx logs: `/var/log/nginx/error.log`

---

**Last Updated**: January 24, 2024
**Version**: 1.0.0
**Status**: ✅ Production Ready
