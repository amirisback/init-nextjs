# Atomic Execution Plan (Generic Template)

> **Catatan:** Rencana ini diselaraskan dengan arsitektur terbaru `Init-nextjs` (Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3 Strict, Tailwind CSS v4.3.5, Serwist v9.6.0, Bun v1.4.4).
> Gunakan setelah **Gate 0 (Pre-Flight Check & Re-konfirmasi)** selesai.

---

## Gate 0 — Pre-Flight Check & Re-konfirmasi (WAJIB)

- [ ] Baca `AGENTS.md`, `GUIDELINE.md`, `prompt_ai/prompt.md`, dan `prompt_ai/requirement.md`.
- [ ] Cek apakah masih ada placeholder `[ISI: ...]`, `<...>`, `TODO`, atau field wajib yang kosong/belum jelas.
- [ ] Jika **ada** yang belum diisi atau belum terkonfirmasi → **STOP**, rangkum kekurangan, ajukan pertanyaan klarifikasi, dan tunggu jawaban user sebelum lanjut ke Phase 0.
- [ ] Pastikan status eksekusi jelas: **Proyek Riil** (hapus demo & `prompt_ai/` di akhir) atau **Revisi Template** (pertahankan demo & `prompt_ai/`).

**Exit Criteria:** Semua requirement inti, sumber data/aset, scope, dan izin cleanup sudah terkonfirmasi oleh user.

---

## Phase 0 — Audit & Cleanup Awal

- [ ] Baca dokumentasi relevan di `node_modules/next/dist/docs/`.
- [ ] Jika proyek riil dan dikonfirmasi:
  - [ ] Hapus `src/app/demo-encryption/`.
  - [ ] Hapus link `Demo Page` di `src/app/page.tsx`.
  - [ ] Hapus `"/demo-encryption/"` dari `disallow` di `src/app/robots.ts`.
  - [ ] Perbarui/hapus test demo terkait di `e2e/app.test.ts` dan `playwright/app.browser.ts`.
- [ ] Perbarui `.env` tunggal (`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION`, `NEXT_PUBLIC_SITE_KEYWORDS`, `NEXT_PUBLIC_TWITTER_HANDLE`, `NEXT_PUBLIC_DEFAULT_LOCALE`, `GOOGLE_SITE_VERIFICATION`).
- [ ] Jika ada host gambar/API eksternal terkonfirmasi, update `images.remotePatterns` dan CSP di `next.config.ts`.

**Exit Criteria:** Tidak ada referensi/test mati ke `/demo-encryption/`, dan `.env` tetap menjadi satu-satunya file environment.

---

## Phase 1 — Design System, Data Schema & i18n

- [ ] Invoke & patuhi skills UI wajib: `using-superpowers`, `hallmark`, `ui-ux-pro-max`, `tailwind-design-system`.
- [ ] Definisikan design tokens warna, tipografi, dan radius di `src/app/globals.css` (pertahankan `@custom-variant dark (&:where(.dark, .dark *));` dan `@theme inline`).
- [ ] Definisikan tipe TypeScript eksplisit (mis. `src/types/`) dan data dummy JSON lokal (mis. `src/data/`) sesuai domain pada `requirement.md`.
- [ ] Sinkronkan semua string UI di `src/dictionaries/id.json` dan `src/dictionaries/en.json` dengan struktur key identik.
- [ ] Sesuaikan `src/app/manifest.ts` dan `src/app/opengraph-image.tsx` (`1200×630` PNG) dengan branding proyek.

**Exit Criteria:** `bun test src/lib/__tests__/i18n.test.ts` lulus (struktur key `id.json` & `en.json` 100% identik).

---

## Phase 2 — Shared Components

- [ ] Bangun komponen reusable di `src/app/_components/` (mis. `header.tsx`, `footer.tsx`, `button.tsx`, dan komponen domain).
- [ ] Pertahankan `json-ld.tsx`, `error-fallback.tsx`, `language-switcher.tsx`, dan `theme-switcher.tsx` (switcher default hide/gone kecuali user meminta tampil).
- [ ] Pastikan semua komponen mendukung 8-state (default, hover, focus, active, disabled, loading, empty, error), contrast WCAG AA, touch target minimal `44px`, dark mode penuh, semantic HTML, dan `type="button"` eksplisit pada tombol non-submit.
- [ ] Gunakan `next/image` (prop `preload` untuk gambar LCP, bukan `priority`).

**Exit Criteria:** Tidak ada tag `<img>` mentah, tidak ada inline style, dan tidak ada warning TypeScript/ESLint.

---

## Phase 3 — Pages, Metadata Templates & SEO

- [ ] Pastikan `src/app/layout.tsx` memakai `createRootMetadata()` dan `<JsonLd data={generateOrganizationJsonLd(...)} />`.
- [ ] Implementasikan setiap halaman yang tercantum di `prompt_ai/requirement.md`:
  - [ ] Halaman publik memakai `createPageMetadata()` (atau `createArticleMetadata()` untuk artikel) dengan `title` singkat (tanpa mengulang nama brand) + `<JsonLd>` relevan (`WebSite` / `BreadcrumbList`).
  - [ ] Halaman utilitas/privat memakai `createNoIndexMetadata()`.
- [ ] Perbarui `STATIC_ROUTES` di `src/app/sitemap.ts` dengan seluruh rute publik dan `lastModified` deterministik (jangan gunakan `new Date()` per request).
- [ ] Pastikan `openGraph.images` / `twitter.images` di-omit jika tidak memakai custom image per halaman agar `src/app/opengraph-image.tsx` aktif otomatis.

**Exit Criteria:** Setiap halaman punya tepat satu `<h1>`, canonical URL valid, metadata lengkap tanpa duplikasi nama brand, dan `sitemap.xml` / `robots.txt` valid.

---

## Phase 4 — Polish & Responsive Check

- [ ] Verifikasi alur interaksi utama, validasi form, empty state, dan error state sesuai `prompt_ai/requirement.md`.
- [ ] Periksa tata letak mobile-first (`sm:`, `md:`, `lg:`) serta light/dark mode di seluruh halaman.
- [ ] Pastikan tidak ada `console.log` tertinggal dan tidak ada overflow horizontal.

**Exit Criteria:** Semua user flow di `prompt_ai/requirement.md` berjalan mulus di mobile & desktop pada kedua tema.

---

## Phase 5 — Verification Gate

- [ ] `bun run typecheck` — exit code `0`, 0 error.
- [ ] `bun run format:check` — exit code `0`.
- [ ] `bun run lint` — exit code `0`, 0 error & 0 warning (tanpa suppression).
- [ ] `bun test` — semua unit & integration tests lulus.
- [ ] `bun run build` — production build & Serwist Service Worker sukses.
- [ ] `bun run test:browser` — jalankan bila Chromium Playwright tersedia.

**Exit Criteria:** Seluruh command verifikasi lulus tanpa error.

---

## Phase 6 — Final Cleanup (Hanya Proyek Riil)

- [ ] Pastikan terkonfirmasi bahwa ini adalah proyek riil (bukan revisi template `Init-nextjs`) dan Phase 0–5 lulus 100%.
- [ ] Hapus seluruh folder `prompt_ai/`:
  - PowerShell: `Remove-Item -Recurse -Force prompt_ai`
  - Bash/POSIX: `rm -rf prompt_ai`
- [ ] Periksa `git status` bersih dari file sementara / sisa `prompt_ai/`.

**Exit Criteria:** Direktori `prompt_ai/` sudah tidak ada lagi di proyek produksi.
