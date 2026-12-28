# Security Policy

Kebijakan keamanan untuk repositori **[Init-nextjs (Amir App)](https://github.com/amirisback/Init-nextjs)**.

## Supported Versions

Proyek ini adalah template starter Next.js (`package.json`: `0.1.0`). Perbaikan keamanan hanya diberikan untuk versi terbaru pada branch utama:

| Version / Branch  | Supported          |
| ----------------- | ------------------ |
| `master` (`0.x`)  | :white_check_mark: |
| Tag / commit lama | :x:                |

Sebelum melaporkan kerentanan, pastikan masalah dapat direproduksi pada commit terbaru di branch `master`.

## Reporting a Vulnerability

**Jangan** melaporkan kerentanan keamanan melalui GitHub Issue publik, Pull Request publik, atau diskusi terbuka.

Silakan laporkan secara privat melalui salah satu jalur berikut:

1. **GitHub Private Vulnerability Reporting (Direkomendasikan):**
   [https://github.com/amirisback/Init-nextjs/security/advisories/new](https://github.com/amirisback/Init-nextjs/security/advisories/new)
2. **Email Maintainer:**
   **faisalamircs@gmail.com** dengan subjek `[SECURITY] Init-nextjs — <ringkasan singkat>`

### Informasi yang Perlu Disertakan

- Deskripsi singkat kerentanan dan potensi dampaknya
- File/endpoint/komponen terdampak (mis. `src/proxy.ts`, `src/lib/crypto.ts`, `src/lib/rate-limiter.ts`, `src/lib/seo.ts`)
- Langkah reproduksi (PoC minimal) atau konfigurasi terkait
- Saran mitigasi (jika ada)

### Estimasi Respons

- **Konfirmasi penerimaan:** maksimal **72 jam**
- **Evaluasi awal & klasifikasi tingkat risiko:** maksimal **7 hari**
- **Perbaikan & disclosure terkoordinasi:** segera setelah patch siap dan diverifikasi melalui `typecheck`, `lint`, `test`, dan `build`

Jika laporan diterima, perbaikan akan dipublikasikan melalui commit/release terbaru dan pelapor akan diberi kredit (kecuali meminta anonim). Jika laporan ditolak (di luar cakupan atau bukan kerentanan), alasan teknisnya akan disampaikan secara jelas.

## Scope & Security Notes

### Cakupan Keamanan Template Ini

- `src/lib/crypto.ts` — enkripsi/dekripsi `AES-256-GCM` (`server-only`)
- `src/lib/obfuscator.ts` — obfuscation ID `Sqids`
- `src/lib/env.ts` & `src/instrumentation.ts` — validasi environment saat startup
- `src/proxy.ts`, `src/lib/rate-limiter.ts`, `src/lib/security-guards.ts` — proteksi probe path, scanner bot filter, dan rate limiting
- `src/app/_components/json-ld.tsx` & `src/lib/seo.ts` — sanitasi output JSON-LD (`\u003c`) dan metadata
- `next.config.ts` — HTTP security headers & Content Security Policy (CSP)
- `src/app/demo-encryption/` — Server Actions demo (validasi panjang input & error handling)

### Di Luar Cakupan / Catatan Desain yang Diketahui

- **Nilai placeholder `ENCRYPTION_KEY` di `.env`:** sengaja disediakan untuk kemudahan development lokal (`src/lib/env.ts` memicu error pada `NODE_ENV=production` jika masih memakai placeholder).
- **Sqids bukan enkripsi kriptografis:** `src/lib/obfuscator.ts` hanya menyamarkan integer berurutan agar URL tidak mudah ditebak. Untuk data sensitif, gunakan `src/lib/crypto.ts` (`AES-256-GCM`).
- **Rate limiter in-memory:** `src/lib/rate-limiter.ts` dirancang untuk single-instance / starter template. Untuk deployment multi-instance/serverless produksi, gunakan store terdistribusi (mis. Redis/Upstash) atau edge WAF.
- **Rute demo `src/app/demo-encryption/`:** wajib dihapus sebelum deployment aplikasi produksi.
- Serangan denial-of-service (DoS/DDoS), spam otomatis, atau rekayasa sosial terhadap maintainer maupun deployment pihak ketiga yang dibuat dari template ini.

## Best Practices untuk Pengguna Template

1. Ganti `ENCRYPTION_KEY` dengan kunci acak **tepat 32 byte UTF-8** melalui secret manager platform deployment (atau `git update-index --skip-worktree .env` bila disimpan lokal).
2. Jangan pernah menambahkan prefix `NEXT_PUBLIC_` pada secret server.
3. Pertahankan aturan **1 file `.env` tunggal** (hindari membuat `.env.local` atau file env lain yang rawan tidak sengaja ter-commit).
4. Perketat directive CSP di `next.config.ts` sesuai kebutuhan produksi (mis. nonce/hash untuk `script-src` bila memungkinkan).
5. Hapus `src/app/demo-encryption/`, link demo, entri `/demo-encryption/` di `src/app/robots.ts`, dan test demo sebelum rilis produksi.
