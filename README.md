# WebGIS Risiko Banjir Balunijuk–Kampak

Aplikasi WebGIS ini terdiri dari dua aplikasi terpisah:

- `backend/`: REST API Express, MySQL (`mysql2`), unggah foto (`multer`), serta ekspor CSV/PDF.
- `frontend/`: React, Tailwind CSS, dan React-Leaflet.

## Menjalankan aplikasi

1. Untuk database baru, import satu kali [dump final](./db_geospasial_banjir.sql) ke MySQL 8.4. Dump ini sudah mencakup skema final dan data simulasi; jangan jalankan migrasi setelah import.
2. Terminal pertama: buka `backend/`, salin `.env.example` sebagai `.env`, lalu sesuaikan konfigurasi. Akun demo lokal memakai username `admin` dan password `change-this-password`; ganti dengan password kuat sebelum aplikasi dipublikasikan. Backend menolak password demo itu saat `NODE_ENV=production`. Jalankan `npm install`, lalu `npm run dev`.
3. Terminal kedua: buka `frontend/`, salin `.env.example` sebagai `.env`, lalu isi `VITE_ADMIN_WHATSAPP` dengan nomor WhatsApp admin dalam format internasional. Jalankan `npm install`, lalu `npm run dev`.
4. Buka `http://localhost:5173`. Kredensial admin diatur melalui `ADMIN_USERNAME` dan `ADMIN_PASSWORD` pada `.env` backend. Kalender booking selalu tampil; permintaan booking dan chat admin diteruskan ke WhatsApp.

Jika database lama sudah di-import sebelum dump final tersedia, jangan import dump final di atasnya. Jalankan migrasi lama masing-masing satu kali sesuai [petunjuk backend](./backend/README.md). Login admin dikonfigurasi melalui `.env`, bukan tabel akun pada database.

Rincian endpoint, kebijakan risiko, dan batasan data ada di [dokumentasi backend](./backend/README.md).
