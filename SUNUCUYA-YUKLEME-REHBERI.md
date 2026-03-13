# 🚀 Sunucuya Yükleme Rehberi - MHForrest.com

## ⚠️ ÖNEMLİ: Bu Dosyalar SUNUCUYA YÜKLENMEYECEk
```
.env.local
.env.local.example
node_modules/
.next/
.git/
*.md (dokümantasyon dosyaları)
database-setup.sql
setup-database-*.sql
mhforrest_*.sql (dump dosyaları)
scripts/ (kurulum scriptleri)
drizzle/
drizzle.config.ts
AUDIT-*.md
DEPLOYMENT-*.md
SECURITY-*.md
*.txt (dokümantasyon)
Arşiv.zip
```

## 📦 ADIM 1: Veritabanını Kur (phpMyAdmin)

1. phpMyAdmin'e giriş yap
2. Sol menüden veritabanını seç: `mhforrest_db`
3. "SQL" sekmesine tıkla
4. **setup-database-tables-only.sql** dosyasının içeriğini kopyala-yapıştır
5. "Go" / "Çalıştır" butonuna tıkla
6. ✅ 3 tablo oluşturulmalı: `admin_users`, `thinking_texts`, `static_pages`

---

## 📁 ADIM 2: Proje Dosyalarını Yükle (FTP/cPanel File Manager)

### Yüklenecek Klasörler ve Dosyalar:

```
📁 mrforrest/                          (Ana klasör - sunucuda public_html veya benzeri)
│
├── 📁 app/                            (TÜM KLASÖR - Sayfalar ve API routes)
│   ├── 📁 about/
│   ├── 📁 admin/
│   ├── 📁 api/
│   ├── 📁 contact/
│   ├── 📁 domains/
│   ├── 📁 itza/
│   ├── 📁 thinking/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
│
├── 📁 components/                     (TÜM KLASÖR - React bileşenleri)
│   ├── 📁 admin/
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── JsonLd.tsx
│   └── LoadingBar.tsx
│
├── 📁 lib/                            (TÜM KLASÖR - Yardımcı fonksiyonlar)
│   ├── 📁 db/
│   ├── auth.ts
│   ├── sanitize.ts
│   ├── storage.ts
│   ├── two-factor.ts
│   └── types.ts
│
├── 📁 public/                         (TÜM KLASÖR - Statik dosyalar)
│   ├── 📁 images/
│   ├── manifest.json
│   ├── favicon.ico
│   └── ... (diğer statik dosyalar)
│
├── 📄 .env.production                 ⚠️ ÖNEMLİ: Gerçek bilgilerle doldur
├── 📄 middleware.ts
├── 📄 next.config.ts
├── 📄 package.json
├── 📄 package-lock.json
├── 📄 tailwind.config.ts
├── 📄 tsconfig.json
└── 📄 postcss.config.mjs
```

---

## 🔧 ADIM 3: .env.production Dosyasını Güncelle

Sunucuya yüklemeden ÖNCE, `.env.production` dosyasını **gerçek sunucu bilgileriyle** güncelle:

```env
NEXTAUTH_SECRET=kvCRqY0XqTlXr/Np5SYCY9WERhw7UUTtRQpwVvl3wcs=
NEXTAUTH_URL=https://mhforrest.com

NEXT_PUBLIC_SITE_URL=https://mhforrest.com

ADMIN_EMAIL=matthewhforrest@yahoo.co.uk
ADMIN_PASSWORD=Freddy54321$$$$$

# ⚠️ BUNLARI HOSTING PANELİNDEKİ BİLGİLERLE DEĞİŞTİR
DB_HOST=localhost                      # veya hosting'in verdiği host
DB_USER=mhforrest_dev                  # hosting'in verdiği kullanıcı adı
DB_PASSWORD=onedeV1511pq               # hosting'in verdiği şifre
DB_NAME=mhforrest_db                   # oluşturduğun veritabanı adı
```

---

## 🚀 ADIM 4: Sunucuda Kurulum

### A) SSH Erişimi VARSA (Önerilen):

```bash
# 1. Sunucuya bağlan
ssh kullanici@sunucu-ip

# 2. Proje klasörüne git
cd /home/kullanici/mhforrest.com  # veya public_html

# 3. Node.js bağımlılıklarını yükle
npm install --production

# 4. Next.js projesini build et
npm run build

# 5. Admin kullanıcısını oluştur
npm run setup-admin

# 6. Sunucuyu başlat
npm run start
```

### B) cPanel/Hosting Panel VARSA:

1. **File Manager** veya **FTP** ile tüm dosyaları yükle
2. **Terminal** (varsa) veya **cPanel Node.js App** bölümünden:
   ```bash
   npm install --production
   npm run build
   npm run setup-admin
   ```
3. **Node.js App Setup**:
   - Application Mode: `Production`
   - Application Startup File: `node_modules/next/dist/bin/next`
   - Arguments: `start`

---

## ✅ ADIM 5: İlk Admin Kullanıcısını Oluştur

Sunucuda terminal/SSH ile:

```bash
npm run setup-admin
```

Bu komut `.env.production` dosyasındaki `ADMIN_EMAIL` ve `ADMIN_PASSWORD` bilgilerini kullanarak ilk admin kullanıcısını oluşturur.

---

## 🧪 ADIM 6: Test Et

1. **Ana Sayfa**: https://mhforrest.com
2. **Admin Login**: https://mhforrest.com/admin/login
3. **Giriş Bilgileri**:
   - Email: matthewhforrest@yahoo.co.uk
   - Password: Freddy54321$$$$$

---

## 🔒 GÜVENLİK KONTROL LİSTESİ

- [ ] `.env.production` dosyası sunucuda güvenli (chmod 600)
- [ ] `.env.local` dosyası SUNUCUYA YÜKLENMEDİ
- [ ] Veritabanı kullanıcısı güçlü şifre kullanıyor
- [ ] NEXTAUTH_SECRET rastgele ve güçlü
- [ ] Admin şifresi güçlü
- [ ] HTTPS sertifikası aktif (mhforrest.com için)
- [ ] 2FA etkinleştirildi (admin/two-factor sayfasından)

---

## 📞 Sorun Olursa

### Hata: "Database connection failed"
- `.env.production` dosyasındaki DB bilgilerini kontrol et
- phpMyAdmin'de kullanıcının veritabanına erişimi olduğunu doğrula

### Hata: "NEXTAUTH_URL mismatch"
- `.env.production` dosyasında `NEXTAUTH_URL=https://mhforrest.com` olduğundan emin ol

### Hata: "Admin user not found"
- `npm run setup-admin` komutunu çalıştır
- Veritabanında `admin_users` tablosunu kontrol et

---

## 📋 ÖZET KOMUTLAR

```bash
# Veritabanı kurulumu (phpMyAdmin'de SQL olarak)
# setup-database-tables-only.sql dosyasını çalıştır

# Sunucuda (SSH)
npm install --production
npm run build
npm run setup-admin
npm run start

# Test
curl https://mhforrest.com
```

✅ Başarıyla kuruldu mu? Admin paneline giriş yapıp içerik ekleyebilirsin!
