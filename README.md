# Pulse Social

Twitter / Instagram tarzı temel sosyal medya platformu.

## Teknoloji
- Next.js 15 (App Router)
- Prisma + PostgreSQL
- Tailwind CSS
- Cloudflare R2 / S3 (medya)

## Kurulum

```bash
npm install
cp .env.example .env
# DATABASE_URL ve JWT_SECRET doldur
npx prisma db push
npm run dev
```

## Özellikler
- Kayıt / Giriş (KVKK onaylı)
- Ana akış
- Keşfet
- Gönderi oluşturma + medya
- Takip sistemi
- Şikayet sistemi
- Profil
- Bildirimler
- Soft delete + hesap silme
