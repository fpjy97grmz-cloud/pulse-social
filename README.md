# Pulse Social

Twitter / Instagram tarzı tam sosyal medya platformu iskeleti.

## Özellikler
- Kayıt / Giriş (yaş kontrolü + KVKK onayı)
- Ana akış (timeline)
- Keşfet
- Gönderi oluşturma (metin + medya)
- Beğeni, yorum, repost sayacı
- Takip sistemi
- Profil sayfası
- Arama
- Bildirimler
- Şikayet sistemi + moderasyon temeli
- Hesap silme (soft delete)
- Hashtag desteği
- Medya yükleme (R2/S3)
- Alt navigasyon

## Kurulum
```bash
git clone https://github.com/fpjy97grmz-cloud/pulse-social.git
cd pulse-social
npm install
cp .env.example .env
# DATABASE_URL ve JWT_SECRET doldur
npx prisma db push
npm run dev
```

## Not
Bu çalışır bir iskelettir. Gerçek production için JWT cookie, rate limit, spam koruması ve avukat ile hazırlanmış yasal metinler eklenmelidir.
