# Belajar Vibe Coding - Backend Setup

Proyek backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Persyaratan
- [Bun](https://bun.sh/)
- MySQL Server

## Setup & Instalasi

1. Salin file environment:
   ```bash
   cp .env.example .env
   ```
2. Sesuaikan konfigurasi koneksi MySQL di `.env`:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/belajar_vibe_coding"
   PORT=3000
   ```

3. Generate migrasi database (jika ada perubahan schema):
   ```bash
   bun run db:generate
   ```

4. Push schema langsung atau jalankan migrasi:
   ```bash
   bun run db:push
   ```

## Menjalankan Server

- Mode development (hot-reload):
  ```bash
  bun run dev
  ```
- Mode production:
  ```bash
  bun run start
  ```

## Endpoints

- `GET /` : Health check endpoint
- `GET /users` : Mengambil daftar semua user dari database MySQL
- `POST /users` : Menambahkan user baru (body: `{ "name": "...", "email": "..." }`)
