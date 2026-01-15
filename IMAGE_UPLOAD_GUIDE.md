# Image Upload Özelliği - Kullanım Kılavuzu

## ✅ Özellik Tamamlandı!

Admin paneline güvenli görsel yükleme özelliği eklendi.

## 🎯 Özellikler

### Güvenlik
- ✅ **Dosya Tipi Kontrolü**: Sadece JPEG, JPG, PNG, WebP
- ✅ **Boyut Limiti**: Maksimum 5MB
- ✅ **Dosya Adı Sanitization**: Güvenli dosya isimleri
- ✅ **Authentication**: Sadece admin kullanıcı yükleyebilir

### Teknik Detaylar
- **Yükleme Yeri**: `/public/uploads/`
- **URL Formatı**: `/uploads/timestamp-filename.ext`
- **Optimizasyon**: Next.js Image component ile otomatik optimizasyon
- **Responsive**: Mobil ve desktop uyumlu görseller

## 📖 Kullanım

### 1. Yeni Yazı Eklerken Görsel Yükleme

1. Admin paneline giriş yapın: `http://localhost:3000/admin/login`
2. "Thinking" → "Create New Text" tıklayın
3. Form alanlarını doldurun:
   - **Title**: Yazı başlığı
   - **Slug**: URL (otomatik oluşur)
   - **Summary**: Kısa özet
   - **Featured Image**: 👈 Yeni alan!
     - "Choose File" butonuna tıklayın
     - Bilgisayarınızdan görsel seçin (JPEG/PNG/WebP, max 5MB)
     - Görsel otomatik yüklenecek ve önizleme gösterilecek
   - **Body**: Markdown içerik
4. "Save" tıklayın

### 2. Mevcut Yazıya Görsel Ekleme

1. `/admin/thinking` sayfasına gidin
2. Düzenlemek istediğiniz yazının yanındaki "Edit" tıklayın
3. "Featured Image" alanından görsel yükleyin
4. "Save" tıklayın

### 3. Görseli Kaldırma

- Yüklenen görselin üzerinde "Remove" butonu görünür
- Tıklayarak görseli kaldırabilirsiniz
- Kaydetmeyi unutmayın!

## 🎨 Görsel Önerileri

### Önerilen Boyutlar
- **Genişlik x Yükseklik**: 1200 x 630 piksel
- **Aspect Ratio**: 2:1 (landscape)
- **Format**: JPEG (fotoğraflar için) veya PNG (grafikler için)
- **Dosya Boyutu**: 500KB - 2MB arası ideal

### Görsel Kalitesi
- **Çözünürlük**: 72-150 DPI (web için yeterli)
- **Kompresyon**: Orta seviye (kalite ile boyut dengesi)
- **Renk Profili**: sRGB

## 📍 Görseller Nerede Görünür?

### 1. Thinking Index Sayfası (`/thinking`)
- Eğer yazıda görsel varsa, başlık üzerinde görünür
- 2:1 aspect ratio
- Hover efekti ile hafif opacity değişimi
- Tıklanabilir (yazı detayına götürür)

### 2. Yazı Detay Sayfası (`/thinking/[slug]`)
- Başlık ve özetten sonra, içerikten önce görünür
- Tam genişlikte
- 2:1 aspect ratio
- Yuvarlak köşeler

## 🔒 Güvenlik Özellikleri

### Client-Side Validation
- Dosya tipi kontrolü
- Dosya boyutu kontrolü (5MB)
- Anlık hata mesajları

### Server-Side Validation
- Mime-type doğrulama
- Dosya boyutu tekrar kontrolü
- Dosya adı sanitization
- Authentication kontrolü

### Dosya Saklama
- Benzersiz dosya isimleri (timestamp + sanitized name)
- Public klasörde saklanır
- Git'e commit edilmez (.gitignore'da)

## 🚀 API Endpoint

### POST `/api/admin/upload`

**Headers:**
```
Authorization: Required (NextAuth session)
Content-Type: multipart/form-data
```

**Body:**
```
file: File (JPEG/PNG/WebP, max 5MB)
```

**Response (Success):**
```json
{
  "url": "/uploads/1704816000000-my-image.jpg"
}
```

**Response (Error):**
```json
{
  "error": "Invalid file type. Only JPEG, PNG, and WebP are allowed."
}
```

## 📊 Veri Modeli

ThinkingText'e yeni alan eklendi:

```typescript
interface ThinkingText {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  image?: string;  // 👈 Yeni alan (opsiyonel)
  order: number;
  createdAt: string;
  updatedAt: string;
}
```

## 🛠️ Teknik Implementasyon

### Dosya Yapısı
```
/app
  /api/admin/upload
    route.ts              # Upload API endpoint
/components/admin
  ThinkingForm.tsx        # Image upload UI
/app/thinking
  /[slug]
    page.tsx             # Image display (detail)
  page.tsx               # Image display (index)
/lib
  types.ts               # ThinkingText model güncellendi
/public
  /uploads               # Yüklenen görseller (.gitignore'da)
```

### Next.js Configuration
```typescript
// next.config.ts
images: {
  remotePatterns: [
    { protocol: 'http', hostname: 'localhost' },
    { protocol: 'https', hostname: '**' },
  ],
}
```

## ⚠️ Önemli Notlar

1. **Backup**: Görseller `/public/uploads` klasöründe. Backup almayı unutmayın!
2. **Production**: `.env.local` dosyasında production URL'i güncelleyin
3. **Storage**: Çok fazla görsel yüklenirse hosting storage limitine dikkat edin
4. **Optimization**: Next.js Image component otomatik olarak görselleri optimize eder
5. **Git**: Görseller git'e commit edilmez (data klasörü gibi)

## 🐛 Sorun Giderme

### "Upload failed" hatası
- Dosya boyutunu kontrol edin (max 5MB)
- Dosya tipini kontrol edin (JPEG/PNG/WebP)
- Admin olarak giriş yaptığınızdan emin olun

### Görsel görünmüyor
- Dev server'ı yeniden başlatın: `npm run dev`
- Browser cache'i temizleyin
- `/public/uploads` klasörünün var olduğundan emin olun

### "File too large" hatası
- Görseli sıkıştırın (TinyPNG.com gibi araçlar kullanın)
- Görseli yeniden boyutlandırın (max 1920px genişlik yeterli)

## ✨ Örnek Kullanım Senaryosu

```
1. Admin login → admin@mhforrest.com / changeme
2. Thinking → Create New Text
3. Title: "Yapay Zeka ve Gelecek"
4. Summary: "AI teknolojisinin gelişimi üzerine düşünceler"
5. Image: mountain-landscape.jpg yükle (1.2MB, 1200x630px)
6. Body: Markdown içerik yaz
7. Save
8. /thinking sayfasında görsel ile beraber görünür
9. Yazıya tıkla → detay sayfasında tam boyutta görünür
```

## 📈 Gelecek İyileştirmeler (Opsiyonel)

- [ ] Image cropping tool
- [ ] Multiple image upload
- [ ] Image gallery
- [ ] Alt text editing
- [ ] Image CDN integration
- [ ] Automatic thumbnail generation

---

**Özellik tamamlandı ve kullanıma hazır! 🎉**
