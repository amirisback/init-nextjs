# Project Requirement Template

> **Petunjuk Penggunaan:** Isi semua bagian yang bertanda `[ISI: ...]` sebelum menjalankan `prompt_ai/prompt.md`.
> Jika ada bagian yang lupa Anda isi atau masih default, **AI wajib berhenti dan bertanya balik untuk re-konfirmasi** sebelum mulai menulis kode.

---

## 🧠 1. Context & Identitas Proyek

- **Status Eksekusi:** `[ISI: Proyek Riil / Revisi Template]`
- **Nama Website / Brand:** `[ISI: contoh "Acme Studio"]`
- **Tagline Singkat:** `[ISI: maks 1 kalimat]`
- **Objective:** `[ISI: tujuan utama website, produk/layanan yang ditawarkan]`
- **Domain / URL Produksi:** `[ISI: contoh "https://domainanda.com" atau "http://localhost:3000" sementara]`
- **Target Audience:** `[ISI: siapa pengguna utamanya]`
- **Tujuan Bisnis / KPI Utama:** `[ISI: contoh leads, pemesanan, pendaftaran, informasi brand]`
- **Project Base:** `Init-nextjs` (Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3 Strict, Tailwind CSS v4.3.5 `@custom-variant dark`, Serwist PWA v9.6.0, Bun v1.4.4, Metadata Templates `@/lib/seo`, `<JsonLd>` XSS-safe, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `proxy.ts`).

---

## 🌐 2. Bahasa & Lokal

- **Bahasa Default (`NEXT_PUBLIC_DEFAULT_LOCALE`):** `[ISI: id / en]`
- **Dukungan Multi-Bahasa:** `[ISI: id + en sinkron / id saja (tetap simpan struktur dictionary)]`
- **Format Mata Uang / Tanggal (jika relevan):** `[ISI: contoh IDR via Intl.NumberFormat("id-ID") / tidak diperlukan]`

---

## 📋 3. Halaman yang Dibutuhkan

> Tandai setiap halaman apakah **Publik (index)** atau **Privat/Utilitas (noIndex)**.

1. **Homepage** (`/`) — `[Publik]` — `[ISI: section & konten utama homepage]`
2. **`[ISI: Nama Halaman 2]`** (`/[path]`) — `[Publik / noIndex]` — `[ISI: deskripsi konten & aksi]`
3. **`[ISI: Nama Halaman 3]`** (`/[path]`) — `[Publik / noIndex]` — `[ISI: deskripsi konten & aksi]`
4. _(Tambahkan baris lain bila diperlukan)_

---

## ⚙️ 4. Fitur Utama & Alur Interaksi

- [ ] `[ISI: Fitur utama 1]`
- [ ] `[ISI: Fitur utama 2]`
- [ ] `[ISI: Fitur utama 3]`

### Detail Teknis Fungsional

- **Sumber Data:** `[ISI: JSON dummy lokal / REST API (cantumkan base URL) / Server Actions]`
- **Skema Entitas Utama (jika pakai data dummy):** `[ISI: contoh id, slug, title, category, price, description, image, isFeatured]`
- **Alur Interaksi / Form Utama:** `[ISI: contoh submit mock confirmation / redirect WhatsApp wa.me / kirim ke endpoint API / tidak ada]`
- **Persistensi State (jika ada):** `[ISI: React state saja / localStorage / cookie / tidak ada]`
- **Validasi Form & Edge Case:** `[ISI: field wajib, batas karakter, error state]`

---

## 🖼️ 5. Aset, Gambar & Media

- **Sumber Gambar:** `[ISI: buat aset lokal SVG/PNG di public/ / saya sediakan file lokal / URL eksternal (wajib remotePatterns + CSP)]`
- **Ikon & Logo:** `[ISI: pakai ikon sementara di public/ / saya sediakan logo]`
- **Integrasi Pihak Ketiga (jika ada):** `[ISI: Google Maps, Analytics, WhatsApp, dll. / tidak ada]`

---

## 🎨 6. Desain & UI

- **Style Visual:** `[ISI: mis. Minimalis editorial / Modern SaaS / Warm artisanal / Corporate / serahkan ke AI]`
- **Color Palette:** `[ISI: warna utama & aksen / serahkan ke AI sesuai brand]`
- **Typography:** `[ISI: Geist (sudah setup) / pairing font Google Fonts lain]`
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support penuh (`@custom-variant dark`)
- **ThemeSwitcher & LanguageSwitcher:** Default **hide/gone** (`[ISI: tetap hide / tampilkan]`)
- **Referensi Web (opsional):** `[ISI: URL referensi atau "tidak ada"]`

---

## 🔍 7. SEO & Metadata Checklist

- [ ] **Title Default & Template:** `[ISI: default title root layout]`
- [ ] **Deskripsi Situs (120–160 karakter):** `[ISI: deskripsi untuk Google Search]`
- [ ] **Keywords Utama (dipisahkan koma):** `[ISI: keyword1, keyword2, keyword3]`
- [ ] **Twitter/X Handle (opsional):** `[ISI: @handle atau kosongkan]`
- [ ] **Google Search Console Verification (opsional):** `[ISI: token atau kosongkan]`
- [ ] **Sitemap & Robots:** Semua halaman publik masuk `src/app/sitemap.ts` (`lastModified` deterministik); halaman utilitas/privat memakai `createNoIndexMetadata()`.
- [ ] **Open Graph Image:** Sesuaikan `src/app/opengraph-image.tsx` (`1200×630` PNG) dengan branding proyek.

---

## 🚫 8. Out of Scope / Batasan Eksplisit

- `[ISI: hal yang tidak perlu dibuat — default: tanpa auth, database eksternal, payment gateway asli, CMS, dan tanpa install dependency baru tanpa konfirmasi]`

---

## 🧹 9. Konfirmasi Cleanup

- **Hapus Rute Demo (`src/app/demo-encryption/` + test demo)?** `[ISI: Ya (rekomendasi untuk proyek riil) / Tidak]`
- **Hapus Folder `prompt_ai/` Setelah Selesai & Semua Gate Lulus?** `[ISI: Ya (hanya saat proyek riil selesai) / Tidak]`
