# Koloni CV Fafirus API

Backend NestJS untuk layanan CV Fafirus Jaya Berkah. Struktur project mengikuti paradigma modular pada `Lumira-AI_BE`: konfigurasi di `src/config`, fitur di `src/modules`, serta folder persiapan untuk komponen bersama dan database.

## Menjalankan project

```bash
npm install
copy .env.example .env
npm run start:dev
```

Isi `GEMINI_API_KEY` di `.env` sebelum memakai chatbot.
File `.env` dimuat otomatis ketika aplikasi dijalankan dari root project backend.

Beberapa origin CORS dapat ditulis dalam satu nilai dan dipisahkan dengan koma:

```env
CORS_ORIGINS=http://localhost:5173,https://www.domain-anda.com,https://admin.domain-anda.com
```

Format JSON array juga didukung. Origin harus mencakup protokol dan domain frontend persis seperti
yang terlihat pada address bar browser; path setelah domain akan dinormalisasi secara otomatis.

## Chatbot API

`POST /api/v1/chatbot`

Request:

```json
{
  "message": "Apa layanan desain interior yang tersedia?",
  "history": [
    { "role": "user", "text": "Halo" },
    { "role": "model", "text": "Halo, ada yang bisa saya bantu?" }
  ]
}
```

`history` bersifat opsional. Maksimal 20 pesan terakhir dipakai sebagai konteks, dan setiap teks dibatasi 4.000 karakter.

Response sukses (`200`):

```json
{
  "answer": "CV Fafirus Jaya Berkah menyediakan ..."
}
```

Kemungkinan respons error:

- `400`: `message` kosong atau bukan string.
- `503`: `GEMINI_API_KEY` belum dikonfigurasi.
- `502`: Gemini tidak dapat dihubungi, menolak request, atau mengembalikan jawaban kosong.

## Scripts

```bash
npm run build
npm run lint
npm run test
npm run test:e2e
```

Build production menggunakan TypeScript compiler secara langsung, sehingga tidak bergantung pada
Nest CLI yang umumnya tidak diinstal ketika deployment hanya memasang production dependencies.
