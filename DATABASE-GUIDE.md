# MySQL Database Setup Guide - mhforrest.com

## 🎯 Database Configuration

**Database Name**: `mhforrest_db`
**Username**: `mhforrest_dev`
**Password**: `onedeV1511pq`
**Character Set**: utf8mb4
**Collation**: utf8mb4_unicode_ci

---

## 🚀 Quick Production Setup

### 1. Install MySQL (if not installed)

```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

### 2. Create Database & Import Schema

```bash
# Run production setup SQL
mysql -u root -p < PRODUCTION-DATABASE-SETUP.sql
```

### 3. Import Data

**Option A - From Current Server** (if migrating):

```bash
npx tsx scripts/migrate-json-to-mysql.ts
```

**Option B - From SQL Dump**:

```bash
mysql -u mhforrest_dev -ponedeV1511pq mhforrest_db < mhforrest_production_dump.sql
```

### 4. Update Environment

Ensure `.env.production` has:

```bash
DB_HOST=localhost
DB_USER=mhforrest_dev
DB_PASSWORD=onedeV1511pq
DB_NAME=mhforrest_db
```

### 5. Test Connection

```bash
mysql -u mhforrest_dev -ponedeV1511pq mhforrest_db -e "SELECT email FROM admin_users;"
```

---

## 📊 Database Schema

### Tables

1. **admin_users** - Admin authentication
2. **thinking_texts** - Blog posts (3 articles)
3. **static_pages** - CMS content (5 pages)

See `PRODUCTION-DATABASE-SETUP.sql` for full schema.

---

## 💾 Backup Script

```bash
# Create backup directory
mkdir -p /var/backups/mhforrest

# Daily backup script
mysqldump -u mhforrest_dev -ponedeV1511pq mhforrest_db | gzip > /var/backups/mhforrest/db_$(date +%Y%m%d).sql.gz

# Add to crontab (2 AM daily)
0 2 * * * mysqldump -u mhforrest_dev -ponedeV1511pq mhforrest_db | gzip > /var/backups/mhforrest/db_$(date +\%Y\%m\%d).sql.gz
```

---

## 🔐 Security Notes

⚠️ **Change the default password in production!**

```sql
ALTER USER 'mhforrest_dev'@'localhost' IDENTIFIED BY 'NEW_SECURE_PASSWORD';
FLUSH PRIVILEGES;
```

Then update `.env.production`.

---

## ✅ Verification

After setup, verify all tables have data:

```bash
mysql -u mhforrest_dev -ponedeV1511pq mhforrest_db << EOF
SELECT 'admin_users' as table_name, COUNT(*) as rows FROM admin_users
UNION ALL
SELECT 'thinking_texts', COUNT(*) FROM thinking_texts
UNION ALL
SELECT 'static_pages', COUNT(*) FROM static_pages;
EOF
```

Expected output:
- admin_users: 1
- thinking_texts: 3
- static_pages: 5

---

**Status**: ✅ MySQL Ready
**JSON Storage**: ❌ Removed (backed up to `lib/storage-json-backup.ts`)
