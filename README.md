# Praktikum Pemrograman Web — E-Library

Project ini mengikuti Modul Praktikum Pemrograman Web versi 4: Node.js, Express.js, MySQL, session, bcrypt, Joi, dan EJS.

## 1. Persiapan
- Jalankan MySQL dari XAMPP.
- Salin `.env.example` menjadi `.env`.
- Sesuaikan `DB_USER`, `DB_PASSWORD`, `DB_NAME`, dan `DB_PORT` dengan MySQL lokal.
- Buka terminal di folder project dan jalankan `npm install`.

## 2. Migrasi dan menjalankan server
```bash
node migrate.js
node server.js
```
Buka `http://localhost:3000`.

Akun admin awal:
- Email: `admin@elibrary.com`
- Password: `admin123`

Ganti password admin setelah pengujian awal. Buat akun member melalui halaman Register.

## 3. Pengujian Postman
Login melalui browser terlebih dahulu agar session cookie terbentuk. Untuk pengujian API yang dilindungi session, gunakan Postman dengan cookie `connect.sid` dari browser atau login melalui endpoint `POST /login` menggunakan form-urlencoded dan simpan cookie.

| Langkah | Method | URL | Body |
|---|---|---|---|
| Daftar penulis | POST | `/api/v1/authors` | `{"name":"Tere Liye","email":"tereliye@example.com"}` |
| Tambah buku | POST | `/api/v1/books` | `{"title":"Bumi","author_id":1,"published_year":2014,"stock":10}` |
| Lihat buku | GET | `/api/v1/books` | - |
| Ubah judul | PATCH | `/api/v1/books/1` | `{"title":"Bumi - Edisi Spesial Terbitan Baru"}` |
| Hapus penulis | DELETE | `/api/v1/authors/1` | - |

Gunakan header `Content-Type: application/json` untuk body JSON.

## 4. Catatan penting
- Query database menggunakan placeholder `?` dan `pool.execute()` untuk mencegah SQL Injection.
- Password disimpan dalam bentuk hash bcrypt, bukan teks asli.
- Route API dilindungi session; operasi perubahan data hanya untuk admin.
- Migrasi menggunakan `CREATE TABLE IF NOT EXISTS` dan tidak menghapus tabel yang sudah ada. Ini sengaja dibuat agar menjalankan migrasi ulang tidak menghapus data praktikum.
- Relasi `books.author_id` menggunakan `ON DELETE CASCADE` sesuai modul. Jika penulis dihapus, buku terkait ikut terhapus.
- Tugas tambahan update status usulan admin tersedia pada dashboard.
