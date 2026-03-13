#!/bin/bash

echo "🚀 Production Deployment Zip Oluşturuluyor..."

# Zip dosya adı
ZIP_NAME="mhforrest-production-$(date +%Y%m%d-%H%M%S).zip"

echo "📦 Zip adı: $ZIP_NAME"

# Zip oluştur (gereksiz dosyaları hariç tut)
zip -r "$ZIP_NAME" . \
  -x "node_modules/*" \
  -x ".next/*" \
  -x "out/*" \
  -x ".git/*" \
  -x "data/*" \
  -x ".env.local" \
  -x ".env.development" \
  -x ".DS_Store" \
  -x "*.backup" \
  -x "*.bak" \
  -x "*.old" \
  -x "*.zip" \
  -x "Arşiv.zip" \
  -x "*.log" \
  -x "mhforrest_*.sql" \
  -x "setup-database-*.sql" \
  -x "production-data.sql" \
  -x "drizzle/*" \
  -x "drizzle.config.ts" \
  -x "scripts/reset-*.ts" \
  -x "scripts/test-*.ts" \
  -x "scripts/migrate-*.ts" \
  -x "scripts/export-*.ts" \
  -x "app/page.tsx.backup" \
  -x "*.md" \
  -x "AUDIT-*" \
  -x "FRAMEWORK-*" \
  -x "MODERN-*" \
  -x "MYSQL-*" \
  -x "QUICK-*" \
  -x "README-*" \
  -x "SECURITY-*" \
  -x "SERVER-*" \
  -x "SUNUCUYA-*"

echo ""
echo "✅ Zip oluşturuldu: $ZIP_NAME"
echo "📊 Dosya boyutu: $(du -h "$ZIP_NAME" | cut -f1)"
echo ""
echo "📤 Şimdi bu dosyayı sunucuya yükle:"
echo "   scp $ZIP_NAME user@server:/var/www/"
echo ""
echo "🎯 Sunucuda kurulum için:"
echo "   Bak: DEPLOYMENT-INSTRUCTIONS.md"

