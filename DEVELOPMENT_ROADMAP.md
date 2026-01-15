# Development Roadmap — Psikolog Danışmanlık Ödeme Sistemi
**Güncelleme Tarihi:** 13 Ocak 2026

---

## 📋 Genel Harita (4 Faz)

```
FAZA 1 (Hafta 1-2)
├─ DB: Double-booking garantisi + transaction
├─ Ödeme Geçmişi: Hasta/Psikolog/Admin detay ekranları
├─ Seans Notları: UI + ilişkilendirme
└─ Status: Müşteriye teslim için hazır

FAZA 2 (Hafta 3-4)
├─ Psikolog Doğrulama: Belge yükleme + admin onay
├─ Belge Saklama: Güvenli storage + erişim logu
└─ Bildirim Sistemi: Email + SMS temelinde

FAZA 3 (Hafta 5+)
├─ Takvim Entegrasyonu: Google Calendar sync
└─ Rating/Yorum: Seans sonrası değerlendirme

FAZA 4 (Şimdiden doğru temeli at)
├─ API Versionlama: /api/v1
└─ Mobile-ready Auth: Token/refresh + OIDC
```

---

## 🔴 FAZA 1 — Güven & Para Akışı (KRİTİK)

### 1.1 Database: Double-Booking Garantisi
**Amaç:** Uygulama seviyesini aşıp DB constraint ile kanıtlı güvenlik

**İmplementasyon:**
```sql
-- Unique constraint: her psikolog-zaman-slot için maksimum 1 randevu
CREATE UNIQUE INDEX idx_no_double_booking 
ON appointments(therapist_id, appointment_date, appointment_time)
WHERE status != 'CANCELLED';

-- Transaction: para + randevu atomik işlem
BEGIN TRANSACTION
  UPDATE wallet SET balance = balance - amount WHERE user_id = ?;
  INSERT INTO appointments (...) VALUES (...);
  INSERT INTO payment_history (...) VALUES (...);
COMMIT;
```

**Checklist:**
- [ ] Veritabanı migration: constraint ekleme
- [ ] App logic: transaction wrapper
- [ ] Test: concurrent booking attempt (2 request aynı anda)

---

### 1.2 Ödeme Geçmişi Detay Ekranları
**3 farklı rol + dashboard:**

#### A) Hasta Paneli → "Ödemelerim"
```
Tablo columns:
├─ Tarih (seans tarihi)
├─ Psikolog adı + fotoğraf
├─ Brüt miktar (örn: 150 TL)
├─ KDV (örn: 27 TL)
├─ Platform komisyonu (örn: 15 TL)
├─ Net hastaya maliyet (örn: 108 TL) ← highlight
├─ İade durumu (Ödendi / İade Talep / İade Edildi)
└─ Aksiyonlar: [Fatura Görüntüle] [İade Talep] [Seans Notu Oku]

Filter/Search:
├─ Tarih aralığı
├─ Durum (Ödendi, İade Talep, İade Edildi)
└─ Psikolog ismi
```

**Ekran:** `/app/patient/payments`
**Veri Kaynağı:** `payment_history` tablosu

#### B) Psikolog Paneli → "Kazançlarım"
```
Dashboard Cards:
├─ Bu ay toplam: XXX TL
├─ Ödenen: YYY TL
└─ Beklemede: ZZZ TL

Tablo columns:
├─ Tarih (seans tarihi)
├─ Hasta adı
├─ Seans süresi (30/60 dk)
├─ Brüt (therapist ücret)
├─ Sabit komisyon (TBD%)
├─ Vergiler (KDV vs)
├─ Net kazanç ← highlight
├─ Durum (Ödenpd/Beklemede/Ödeme Hatası)
└─ Aksiyonlar: [Detay] [İtiraz] [Fatura]

Seans Bazlı Kırılım: Grafikler
├─ Haftalık kazanç trendi
├─ Seans türüne göre (ilk seans / devam / grup)
└─ Psikolog tarafından talep: Payout istekleri
```

**Ekran:** `/app/therapist/earnings`
**Alt sayfa:** `/app/therapist/earnings/payout-requests`

#### C) Admin Paneli → "Finansal Raporlar"
```
Filtreler:
├─ Tarih aralığı (ay/yıl)
├─ Psikolog filtrelemesi
├─ Hasta filtrelemesi
├─ Ödeme durumu (All/Completed/Failed/Refund)
├─ Seans türü
└─ [CSV İndir] [Rapor Oluştur]

Tablo columns:
├─ ID (transaction)
├─ Tarih + Saat
├─ Hasta (ad + ID)
├─ Psikolog (ad + ID)
├─ Brüt
├─ Sabit komisyon
├─ Değişken komisyon (referral vs)
├─ KDV
├─ Net hastaya maliyet
├─ Net psikolog kazancı
├─ Net platform kazancı
├─ Durum + son güncelleme
└─ Aksiyonlar: [Detay] [İtiraz Yönet] [Manuel Düzeltme]

Özetler:
├─ Platform toplam kazancı
├─ Beklemede para miktarı
├─ İade edilen toplam
└─ Avg session value
```

**Ekran:** `/app/admin/financial-reports`

**Database Schema:**
```sql
CREATE TABLE payment_history (
  id UUID PRIMARY KEY,
  patient_id UUID NOT NULL,
  therapist_id UUID NOT NULL,
  appointment_id UUID NOT NULL,
  
  -- Tutarlar
  gross_amount DECIMAL(10,2),        -- Brüt (hastaya gösterilen)
  vat_amount DECIMAL(10,2),          -- KDV
  platform_commission DECIMAL(10,2), -- Platform komisyonu
  therapist_payout DECIMAL(10,2),    -- Psikolog net
  patient_final_cost DECIMAL(10,2),  -- Hasta net
  
  -- Detaylar
  payment_method VARCHAR(50),
  transaction_id VARCHAR(100),
  status ENUM('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'),
  refund_reason TEXT,
  refund_date TIMESTAMP,
  
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  
  FOREIGN KEY (patient_id) REFERENCES users(id),
  FOREIGN KEY (therapist_id) REFERENCES users(id),
  FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);
```

**Checklist:**
- [ ] Database schema oluştur
- [ ] API endpoints: `/api/payments/*` (filter + paginate)
- [ ] Patient UI: `/app/patient/payments`
- [ ] Therapist UI: `/app/therapist/earnings`
- [ ] Admin UI: `/app/admin/financial-reports`
- [ ] Permission kontrol (sadece kendi verilerini görsün)
- [ ] Fatura PDF generation

---

### 1.3 Seans Notları UI
**Amaç:** Psikolog panelinde hızlı not alma, seansla ilişkilendirme, düzenleme

#### Gereklilikler:
```
Seans Detay Sayfası: /app/therapist/sessions/[appointmentId]

Bölümler:
├─ Seans Bilgileri
│  ├─ Hasta adı + fotoğraf
│  ├─ Tarih + Saat
│  ├─ Seans süresi
│  ├─ Yer (online/clinic)
│  └─ Durum
│
├─ Seans Notları Editor (Rich Text / Markdown)
│  ├─ [✏️ Düzenle] [💾 Kaydet] [🗑️ Sil]
│  ├─ Auto-save (5 saniyede bir)
│  ├─ Şifreli saklama (HIPAA uyumlu)
│  └─ Versiyon geçmişi (kim, ne zaman değiştirdi)
│
├─ İlaç/Reçete Notu
│  ├─ İlaç adı + doz
│  ├─ Reçete tarihi
│  ├─ Psikiyatrist imzası (vs.)
│  └─ Hasta tarafından görülebilir mi? [Toggle]
│
├─ Sonraki Seans Önerisi
│  ├─ Tarihi / Süresi öner
│  ├─ Notlar (neden bu aralık)
│  └─ [Randevu Teklif Gönder]
│
└─ Activity Log
   ├─ Not oluşturuldu: Saat X, Psikolog Y
   ├─ Not güncellendu: Saat X, Psikolog Y
   └─ Not silindu: Saat X, Psikolog Y
```

**Database Schema:**
```sql
CREATE TABLE session_notes (
  id UUID PRIMARY KEY,
  appointment_id UUID NOT NULL UNIQUE,
  therapist_id UUID NOT NULL,
  
  -- İçerik
  notes_body TEXT,              -- Markdown
  medications TEXT,             -- JSON array
  next_session_recommendation TEXT,
  
  -- Güvenlik
  is_encrypted BOOLEAN DEFAULT true,
  visibility_to_patient ENUM('NONE', 'PARTIAL', 'FULL'),
  
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  last_updated_by UUID,
  
  FOREIGN KEY (appointment_id) REFERENCES appointments(id),
  FOREIGN KEY (therapist_id) REFERENCES users(id),
  FOREIGN KEY (last_updated_by) REFERENCES users(id)
);

CREATE TABLE session_notes_history (
  id UUID PRIMARY KEY,
  session_notes_id UUID NOT NULL,
  therapist_id UUID NOT NULL,
  
  action VARCHAR(50),           -- 'CREATED', 'UPDATED', 'DELETED'
  previous_body TEXT,
  new_body TEXT,
  
  created_at TIMESTAMP,
  
  FOREIGN KEY (session_notes_id) REFERENCES session_notes(id),
  FOREIGN KEY (therapist_id) REFERENCES users(id)
);
```

**Checklist:**
- [ ] Database schema oluştur
- [ ] API: POST `/api/sessions/[id]/notes` (create/update)
- [ ] API: GET `/api/sessions/[id]/notes` (fetch)
- [ ] API: DELETE `/api/sessions/[id]/notes` (soft delete)
- [ ] Psikolog UI: Note editor component
- [ ] Auto-save implementation
- [ ] Version history viewer
- [ ] Encryption: at-rest (TBD: ne tür)
- [ ] Audit logging

---

## 🟡 FAZA 2 — Operasyonel Kalite

### 2.1 Psikolog Doğrulama Süreci (Belge Yüklü)

#### Admin Onay Workflow:
```
1. Psikolog Kaydolma
   └─ Belge yükleme: Diplom / Lisans / Mühür

2. Admin Kontrol Paneli: /app/admin/therapist-verification
   ├─ Beklemede (pending)
   │  └─ [Yüklenmiş belge] → [İnceleme] / [Onayla] / [Reddet]
   ├─ Onaylanmış (approved)
   │  └─ Tarih, onaylayan admin, notlar
   └─ Reddedilmiş (rejected)
      └─ Sebep + kayıt yok
      
3. Belge Saklama
   ├─ Güvenli upload: AWS S3 + server-side encryption
   ├─ Erişim logu: Kim, ne zaman, ne için
   └─ Otomasyon: 1 yıl sonra arşivle / 3 yıl sonra sil
```

**Database Schema:**
```sql
CREATE TABLE therapist_verification (
  id UUID PRIMARY KEY,
  therapist_id UUID NOT NULL UNIQUE,
  
  -- Belge bilgileri
  document_s3_path VARCHAR(500),
  document_type VARCHAR(50),     -- 'DIPLOMA', 'LICENSE', 'SEAL'
  document_upload_date TIMESTAMP,
  
  -- Onay workflow
  status ENUM('PENDING', 'APPROVED', 'REJECTED'),
  approved_by_admin_id UUID,
  approval_date TIMESTAMP,
  rejection_reason TEXT,
  reviewer_notes TEXT,
  
  -- Audit
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  
  FOREIGN KEY (therapist_id) REFERENCES users(id),
  FOREIGN KEY (approved_by_admin_id) REFERENCES users(id)
);

CREATE TABLE document_access_log (
  id UUID PRIMARY KEY,
  document_id UUID NOT NULL,
  accessed_by_user_id UUID,
  accessed_at TIMESTAMP,
  reason VARCHAR(100),          -- 'VERIFICATION', 'AUDIT', 'SUPPORT'
  
  FOREIGN KEY (document_id) REFERENCES therapist_verification(id),
  FOREIGN KEY (accessed_by_user_id) REFERENCES users(id)
);
```

**Checklist:**
- [ ] File upload API: `/api/admin/verification/upload`
- [ ] S3 configuration + encryption
- [ ] Admin UI: Verification queue
- [ ] Approval/rejection endpoints
- [ ] Access logging
- [ ] Auto-archive script

---

### 2.2 Bildirim Sistemi (Email Minimum)

**İlk aşama: Email-only**

```
Tetikleyiciler:
├─ Ödeme Alındı → [Hasta + Psikolog]
│  └─ "150 TL ödeme alındı, 27 TL KDV, net tutarınız: 108 TL"
│
├─ Randevu Onaylandı → [Hasta]
│  └─ "15 Ocak 14:00 randevunuz onaylandı. Psikolog: Dr. X"
│
├─ Seans Yaklaşıyor → [Hasta + Psikolog]
│  └─ "Yarın saat 14:00 seanınız var. 15 dk. önceden hazırlanın"
│
└─ İptal/İade → [Hasta]
   └─ "Seansınız iptal edildi. İade TL geri yüklendi"
```

**Database Schema:**
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  
  type VARCHAR(50),             -- 'PAYMENT', 'APPOINTMENT', 'SESSION', 'REFUND'
  title VARCHAR(200),
  body TEXT,
  
  sent_at TIMESTAMP,
  read_at TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE email_logs (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  email_address VARCHAR(255),
  
  type VARCHAR(50),
  subject VARCHAR(200),
  sent_at TIMESTAMP,
  delivery_status ENUM('SENT', 'BOUNCED', 'OPENED'),
  
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

**Checklist:**
- [ ] Email provider integrasyonu (SendGrid / Resend)
- [ ] Email templates (HTML)
- [ ] Notification queue (bullmq vs)
- [ ] User preference: email frekansı
- [ ] Delivery tracking

---

## 🟢 FAZA 3 — Büyüme Özellikleri

### 3.1 Takvim Entegrasyonu (Google Calendar)

**Senkronizasyon:** Psikolog müsaitliğini dış takvimle senkronize → no-show/çakışma azalır

```
Workflow:
1. Psikolog: Google Calendar bağlantısı yap [Authorize]
2. Sistema: Busy/Free slots senkronize (15 dk. aralıkla)
3. Hasta: Sadece serbest slotları görsün
4. Sonuç: Double-booking imkansız + no-show azalır
```

### 3.2 Rating/Yorum Sistemi

```
Seans Sonrası (24 saat içinde):
├─ Hasta: Yıldız (1-5) + yorum
├─ Admin: Moderasyon (opsiyonel, flag edilen vs.)
└─ Psikolog: Profilde görünür, cevap yazabilir
```

---

## 🔵 FAZA 4 — Mobil Hazırlık (Şimdiden Doğru Temeli At)

### 4.1 API Versionlama
```
/api/v1/appointments
/api/v1/payments
/api/v1/therapists
/api/v1/users
```

### 4.2 Mobile-Ready Auth
```
Seçenek 1: Token + Refresh (JWT)
├─ Access token (15 min)
├─ Refresh token (7 gün)
└─ Secure httpOnly cookie (web) / keychain (mobile)

Seçenek 2: OIDC (OpenID Connect)
└─ Standard mobile flows için hazır
```

---

## 📊 Başlangıç Veri Modeli (Özet)

```typescript
// Mevcut
User {
  id, email, role, password, created_at
}

// Yeni
Appointment {
  id, patient_id, therapist_id, date, time, duration, status
}

PaymentHistory {
  id, patient_id, therapist_id, gross, vat, commission, status
}

SessionNotes {
  id, appointment_id, therapist_id, body, medications
}

TherapistVerification {
  id, therapist_id, document_s3_path, status, approved_by
}

Notification {
  id, user_id, type, title, body, read_at
}
```

---

## 🎯 Sonraki Adımlar

1. **Bu haftada başla (FAZA 1):**
   - [ ] Database migration script yaz
   - [ ] Double-booking constraint ekle
   - [ ] Payment history API endpoints
   - [ ] Hasta/Psikolog/Admin dashboard UI

2. **Hafta 2-3 (FAZA 2):**
   - [ ] Psikolog doğrulama
   - [ ] Email bildirim sistemi

3. **Hafta 4+:**
   - [ ] Takvim, rating, mobile prep

---

## 📝 Notlar

- **HIPAA Uyumlu:** Hasta verileri şifreleme, erişim logu
- **PCI-DSS Uyumlu:** Ödeme geçmişi, karşılık gelen tutarlar
- **Vergi:** KDV / Sabit komisyon oranları config'de tutulacak
- **Multi-tenant:** Henüz değil, tek "merhaba platformu" modeli
