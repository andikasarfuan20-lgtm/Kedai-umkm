# Katalog Produk UMKM

Tugas Individu Cloud Computing: aplikasi Next.js + Postgres (Neon) yang di-deploy di Vercel.

- `/` : katalog produk (formulir tambah produk + daftar produk dari database)
- `/health` : cek status aplikasi dan koneksi database

## Menjalankan lokal (opsional)

1. `npm install`
2. Salin `.env.example` menjadi `.env.local`, isi `DATABASE_URL`
3. `npm run dev` lalu buka http://localhost:3000

Kredensial database hanya disimpan sebagai environment variable (tidak ada di kode).
