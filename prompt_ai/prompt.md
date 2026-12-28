Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16.5.3 (App Router, Server Components, React 19.3.1)
- TypeScript 6.0.3 (Strict Mode — jangan upgrade ke TS 7.x sebelum `eslint-config-next` mendukungnya)
- Tailwind CSS v4.3.5 (`@custom-variant dark` & `@theme inline`)
- Progressive Web App (Serwist v9.6.0)
- Google SEO, Metadata Templates, Open Graph (`next/og`), & XSS-safe JSON-LD

**WAJIB baca `GUIDELINE.md`, `AGENTS.md`, `prompt_ai/requirement.md`, `prompt_ai/plan/plan.md`, dan dokumentasi relevan di `node_modules/next/dist/docs/` sebelum melakukan perubahan kode apa pun.**

---

## 🛑 Mandatory Gate 0 — Pre-Flight Check & Re-konfirmasi (WAJIB SEBELUM CODING)

Sebelum menulis atau menghapus kode apa pun, **periksa `prompt_ai/requirement.md` secara menyeluruh**.

Jika ditemukan salah satu kondisi berikut:

- Masih ada placeholder (`[ISI: ...]`, `<...>`, `TODO`, atau baris kosong di bagian wajib).
- **Nama Website**, **Objective**, **Domain/URL**, **Daftar Halaman**, atau **Fitur Utama** masih default/belum diisi.
- **Sumber data**, **sumber gambar**, **alur interaksi utama** (mis. form/checkout/kontak/API/persistensi state), atau **bahasa utama** belum jelas.
- **Preferensi desain** (gaya visual, palet warna, font) masih diserahkan ke AI tanpa arahan eksplisit.
- Belum ada konfirmasi bahwa ini adalah **eksekusi proyek riil** (bukan sekadar revisi template `Init-nextjs`).

**Tindakan WAJIB:**

1. **STOP — JANGAN mulai coding dan JANGAN hapus file apa pun dulu.**
2. Tampilkan daftar singkat poin yang belum diisi / masih default di `prompt_ai/requirement.md`.
3. Ajukan pertanyaan klarifikasi ringkas (pilihan bernomor / singkat) untuk setiap poin yang kurang, sekaligus tanyakan:
   - Apakah nilai yang masih kosong ingin diisi user sekarang atau diserahkan ke AI dengan default yang diusulkan?
   - Konfirmasi penghapusan rute demo (`src/app/demo-encryption/` + test demo) dan penghapusan folder `prompt_ai/` di akhir.
4. **Tunggu jawaban/re-konfirmasi user** sebelum lanjut ke Phase 0.

> **Jika semua field wajib sudah terisi jelas dan user sudah mengonfirmasi**, langsung lanjutkan seluruh fase tanpa berhenti berulang kali.

---

## 🧠 Context & 📋 Requirements

- Requirement utama: `prompt_ai/requirement.md`
- Rencana eksekusi atomic: `prompt_ai/plan/plan.md`

## ⚠️ Constraints, Rules & Out of Scope

### Wajib Dipatuhi

- **Skills UI:** Sebelum mengerjakan layout/UI/CSS, wajib mematuhi **`using-superpowers`**, **`hallmark`**, **`ui-ux-pro-max`**, dan **`tailwind-design-system`** (sesuai `GUIDELINE.md`).
- **Environment:** Gunakan **1 file `.env` tunggal** (tanpa `.env.local`, `.env.development`, `.env.production`, atau `.env.example`).
- **Routing:** Gunakan **Flat Routing + `searchParams`** (hindari nested dynamic routes berlebihan).
- **SEO & Metadata Templates:** Gunakan helper `@/lib/seo` (`createRootMetadata`, `createPageMetadata`, `createArticleMetadata`, `createNoIndexMetadata`) pada setiap route.
- **Open Graph:** Jangan set `openGraph.images` / `twitter.images` ke path mati atau `[]`/`undefined` agar `src/app/opengraph-image.tsx` aktif otomatis.
- **JSON-LD (XSS-Safe):** Render structured data wajib melalui `<JsonLd data={...} />` (`@/app/_components/json-ld`).
- **Images & CSP:**
  - Wajib `next/image` dengan prop **`preload`** untuk gambar LCP (bukan deprecated `priority`).
  - Utamakan aset lokal di `public/` (hindari URL eksternal mati/placeholder tak terverifikasi).
  - Jika memakai gambar/API/font eksternal, wajib konfigurasikan `images.remotePatterns` dan perbarui header CSP di `next.config.ts`.
- **i18n:** Semua string UI wajib lewat dictionary (`src/dictionaries/id.json` & `en.json` sinkron) menggunakan `getCurrentDictionary()`.
- **Switchers:** Default **hide/gone** komponen `ThemeSwitcher` dan `LanguageSwitcher` di UI utama sampai user meminta eksplisit untuk menampilkannya.
- **Kualitas UI & Aksesibilitas:** Mobile-first responsive, dark & light mode penuh (`@custom-variant dark`), contrast WCAG AA, target sentuh minimal `44px`, semantic HTML, satu `<h1>` per halaman, `type="button"` eksplisit pada tombol non-submit, dan 8-state komponen (default, hover, focus, active, disabled, loading, empty, error).
- **Cleanup Rute Demo (saat proyek riil):**
  - Hapus `src/app/demo-encryption/`.
  - Hapus link `Demo Page` di `src/app/page.tsx`.
  - Hapus `"/demo-encryption/"` dari `disallow` di `src/app/robots.ts`.
  - Perbarui/hapus test demo terkait di `e2e/app.test.ts` dan `playwright/app.browser.ts` agar seluruh test suite tetap hijau.
- **Sitemap:** Perbarui `STATIC_ROUTES` di `src/app/sitemap.ts` dengan seluruh rute publik dan `lastModified` deterministik (jangan gunakan `new Date()` per request).

### Out of Scope (Larangan Default)

- **Dilarang install dependency baru** (mis. icon library, state manager, animation library, UI kit) tanpa konfirmasi user terlebih dahulu.
- **Dilarang membuat auth, database, backend eksternal, payment gateway asli, atau CMS** jika tidak diminta secara eksplisit di `prompt_ai/requirement.md`.
- **Dilarang suppress warning** (`// @ts-ignore`, `// eslint-disable`, dll.). Selalu migrasi ke API modern.

### Safety Guard Penghapusan `prompt_ai/`

- **JANGAN hapus `prompt_ai/`** jika task hanya berupa revisi/pembaruan template repositori `Init-nextjs`.
- **WAJIB hapus seluruh folder `prompt_ai/`** (`Remove-Item -Recurse -Force prompt_ai` di PowerShell atau `rm -rf prompt_ai` di POSIX) **HANYA** setelah:
  1. Terkonfirmasi bahwa ini adalah eksekusi proyek riil (bukan edit template).
  2. Seluruh fase di `prompt_ai/plan/plan.md` selesai.
  3. Seluruh command verifikasi lulus dengan exit code `0`.

## 📤 Format Output

- **Bahasa UI & Konten:** Ikuti `prompt_ai/requirement.md` (default: `id` + `en` sinkron di `src/dictionaries/`).
- **Bahasa Penjelasan:** Singkat, Bahasa Indonesia — fokus pada keputusan arsitektur, file yang diubah, dan bukti verifikasi.
- **Code:** Lengkap, TypeScript strict, production-ready, siap dijalankan dengan `bun run dev`.
- **Data:** Definisikan tipe TypeScript eksplisit dan data dummy JSON sesuai domain proyek (bila tidak ada API/backend).

## 🔄 Urutan Pengerjaan

1. **Pre-Flight Check & Re-konfirmasi** (wajib berhenti & bertanya jika `prompt_ai/requirement.md` belum lengkap)
2. **Audit & Cleanup Demo Route** (`src/app/demo-encryption/`, `page.tsx`, `robots.ts`, `e2e/app.test.ts`, `playwright/app.browser.ts`)
3. **Konfigurasi & Design System** (`.env`, `manifest.ts`, `opengraph-image.tsx`, `globals.css`, skema data & tipe, `id.json` + `en.json`)
4. **Shared Components** (`header`, `footer`, `button`, komponen domain reusable)
5. **Halaman & SEO** (implementasi setiap rute + Metadata Templates + `<JsonLd>` + update `sitemap.ts`)
6. **Polish** (8-state komponen, transisi halus, aksesibilitas WCAG, responsive & dark mode check)
7. **Verifikasi Penuh:** `bun run typecheck`, `bun run format:check`, `bun run lint`, `bun test`, `bun run build` (plus `bun run test:browser` bila Chromium Playwright tersedia)
8. **Final Cleanup:** Hapus folder `prompt_ai/` beserta seluruh isinya setelah seluruh syarat Safety Guard terpenuhi
