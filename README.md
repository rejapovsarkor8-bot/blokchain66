# 🎓 EduCertify – Diplom va Sertifikat Tekshiruv Tizimi

Blockchain asosidagi elektron diplom va sertifikatlarni yaratish, saqlash va tekshirish uchun markazlashmagan (DApp) platforma.

## 🚀 Xususiyatlari

| Xususiyat | Tavsif |
|-----------|--------|
| 🏛️ **Diplom/Sertifikat Berish** | Universitet yoki muassasa talabaga Blockchain'da sertifikat yaratadi |
| 🔍 **Haqiqiyligini Tekshirish** | Istalgan kishi ID orqali sertifikat haqiqiyligini tekshira oladi |
| 🔐 **Ruxsat Boshqaruvi** | Talaba o'zi qaysi tashkilotga ko'rish ruxsatini berishni belgilaydi |
| 📚 **Kurs Natijalari** | Onlayn kurs va offline ta'lim natijalarini Blockchain'da qayd etadi |
| 🚫 **Bekor Qilish** | Muassasa noto'g'ri berilgan sertifikatni bekor qila oladi |
| 📋 **Audit Trail** | Barcha tranzaksiyalar Blockchain'da o'chmas iz qoldiradi |

## 🛠️ Texnologiyalar

- **Smart Contract:** Solidity `^0.8.20`
- **Frontend:** React.js + Vite
- **Web3:** Web3.js
- **Deploy:** Vercel (bepul)

## 📁 Loyiha Tuzilmasi

```
sarkor/
├── src/
│   ├── contracts/
│   │   ├── EduCertify.sol        # Asosiy Smart Kontrakt
│   │   └── EduCertifyABI.json    # Kontrakt ABI
│   ├── components/
│   │   ├── StudentPanel.jsx      # Talaba kabineti
│   │   ├── IssuerPanel.jsx       # Muassasa kabineti
│   │   └── VerifyPanel.jsx       # Tekshiruv paneli
│   ├── utils/
│   │   └── web3Provider.js       # Web3 ulanish logikasi
│   ├── App.jsx                   # Asosiy ilova
│   └── index.css                 # Premium UI dizayni
├── index.html
├── package.json
├── vercel.json                   # Vercel deploy sozlamasi
└── vite.config.js
```

## ⚙️ Ishga tushirish

```bash
npm install
npm run dev
```

## 🌐 Vercel'ga Deploy

1. [vercel.com](https://vercel.com) ga kiring
2. GitHub'dan bu repo'ni tanlang
3. "Deploy" bosing – tayyor!
