# Ubuntu Sunucu Deployment Rehberi

## 📦 Sunucuya Yüklenecek Dosyalar

Projenin tamamını zip'leyip yükleyeceksin. **Yüklenmeyecek** dosyalar:
- `node_modules/` (sunucuda yeniden kurulacak)
- `.next/` (sunucuda yeniden build alınacak)
- `data/` (varsa)
- `.env.local` (production kullanılacak)
- Zip arşivleri ve backup dosyaları

## 🎯 Adım Adım Kurulum

### 1. Sunucu Hazırlığı (İlk Kurulum)

```bash
# Sistem güncellemeleri
sudo apt update && sudo apt upgrade -y

# Node.js 20.x kurulumu (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# PM2 kurulumu (process manager)
sudo npm install -g pm2

# MySQL kurulumu (eğer kurulu değilse)
sudo apt install -y mysql-server
sudo mysql_secure_installation

# Nginx kurulumu (reverse proxy)
sudo apt install -y nginx

# Node.js ve npm versiyonlarını kontrol et
node -v  # v20.x.x olmalı
npm -v
```

### 2. Proje Dizini Oluştur

```bash
# Proje klasörü oluştur
sudo mkdir -p /var/www/mhforrest
sudo chown -R $USER:$USER /var/www/mhforrest
cd /var/www/mhforrest
```

### 3. Zip Dosyasını Yükle ve Aç

```bash
# Zip'i yükledikten sonra (örnek: scp veya FileZilla ile)
unzip mhforrest.zip -d /var/www/mhforrest

# Veya doğrudan zip'in içindeyse:
cd /var/www/mhforrest
```

### 4. Environment Variables Ayarla

```bash
# .env.production dosyasını düzenle
nano .env.production
```

**Gerekli değişkenler:**
```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/mhforrest_db"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-super-secret-key-min-32-characters"

# Admin
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="your-secure-password"

# Site
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NODE_ENV="production"
```

**Secret key oluştur:**
```bash
openssl rand -base64 32
```

### 5. Database Kurulumu

```bash
# MySQL'e bağlan
sudo mysql -u root -p

# Database ve user oluştur
CREATE DATABASE mhforrest_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'mhforrest_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON mhforrest_db.* TO 'mhforrest_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Database tablolarını oluştur
mysql -u mhforrest_user -p mhforrest_db < database-setup.sql

# Veya production SQL dump'ı varsa:
mysql -u mhforrest_user -p mhforrest_db < production-ready-database.sql
```

### 6. Bağımlılıkları Kur ve Build Al

```bash
cd /var/www/mhforrest

# Dependencies kur
npm ci --production=false

# Production build
npm run build

# Build sonrası development dependencies temizle (isteğe bağlı)
npm prune --production
```

### 7. PM2 ile Uygulamayı Başlat

```bash
# PM2 ecosystem dosyası oluştur
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'mhforrest',
    script: 'node_modules/next/dist/bin/next',
    args: 'start -p 3000',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
    }
  }]
}
EOF

# Uygulamayı başlat
pm2 start ecosystem.config.js

# Otomatik başlatma (sistem yeniden başladığında)
pm2 startup
pm2 save

# PM2 komutları:
pm2 status          # Durum kontrolü
pm2 logs mhforrest  # Logları göster
pm2 restart mhforrest  # Yeniden başlat
pm2 stop mhforrest     # Durdur
pm2 delete mhforrest   # Sil
```

### 8. Nginx Reverse Proxy Ayarla

```bash
# Nginx config oluştur
sudo nano /etc/nginx/sites-available/mhforrest
```

**Nginx config içeriği:**
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;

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

    # Static files cache
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Public files
    location /uploads {
        alias /var/www/mhforrest/public/uploads;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    client_max_body_size 10M;
}
```

```bash
# Config'i aktif et
sudo ln -s /etc/nginx/sites-available/mhforrest /etc/nginx/sites-enabled/

# Default site'ı kaldır (isteğe bağlı)
sudo rm /etc/nginx/sites-enabled/default

# Nginx test et
sudo nginx -t

# Nginx'i başlat
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### 9. SSL Certificate (Let's Encrypt - ÜCRETSİZ)

```bash
# Certbot kur
sudo apt install -y certbot python3-certbot-nginx

# SSL sertifikası al (otomatik nginx config güncellemesi)
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Otomatik yenileme testi
sudo certbot renew --dry-run
```

### 10. Firewall Ayarları

```bash
# UFW firewall aktif et
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

## ✅ Deployment Tamamlandı!

Site şimdi çalışıyor olmalı: `https://yourdomain.com`

## 🔄 Güncelleme (Update) Adımları

```bash
# 1. Yeni zip'i yükle
cd /var/www/mhforrest

# 2. PM2'yi durdur
pm2 stop mhforrest

# 3. Backup al (isteğe bağlı)
tar -czf backup-$(date +%Y%m%d).tar.gz .next public .env.production

# 4. Yeni dosyaları aç (üzerine yaz)
unzip -o new-version.zip

# 5. Dependencies güncelle
npm ci --production=false

# 6. Yeni build
npm run build

# 7. PM2'yi başlat
pm2 restart mhforrest

# 8. Logları kontrol et
pm2 logs mhforrest
```

## 🐛 Sorun Giderme

### Uygulama çalışmıyor:
```bash
pm2 logs mhforrest  # Hata loglarını kontrol et
pm2 restart mhforrest
```

### Database bağlantı hatası:
```bash
# .env.production'daki DATABASE_URL'i kontrol et
# MySQL'in çalıştığından emin ol
sudo systemctl status mysql
```

### Port zaten kullanımda:
```bash
# 3000 portunu kullanan process'i bul
sudo lsof -i :3000
# Gerekirse kill et
sudo kill -9 PID
```

### Nginx hatası:
```bash
sudo nginx -t  # Config test
sudo systemctl status nginx
sudo journalctl -u nginx -f  # Loglar
```

## 📊 Monitoring

```bash
# PM2 monitoring
pm2 monit

# Disk kullanımı
df -h

# Memory kullanımı
free -m

# CPU kullanımı
top
```

## 🔐 Güvenlik Önerileri

1. **Admin şifresini güçlü yap** (.env.production)
2. **Database şifresini güçlü yap**
3. **NEXTAUTH_SECRET'i rastgele oluştur** (min 32 karakter)
4. **SSH key authentication kullan** (password authentication'ı kapat)
5. **Fail2ban kur** (brute force saldırılarına karşı)
6. **Düzenli backup al** (database + uploads klasörü)

```bash
# Fail2ban kurulumu
sudo apt install -y fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

## 📁 Önemli Dizinler

- Uygulama: `/var/www/mhforrest`
- Uploads: `/var/www/mhforrest/public/uploads`
- Nginx config: `/etc/nginx/sites-available/mhforrest`
- PM2 logs: `~/.pm2/logs/`
- SSL certificates: `/etc/letsencrypt/live/yourdomain.com/`

---

**Hazırlayan:** Claude Sonnet 4.5
**Tarih:** 2026-01-25
