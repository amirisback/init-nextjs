# 🚀 Init Next.js — Amir App

Template starter **Next.js 16.5.3** (App Router) modern berbasis **React 19.3.1**, **Tailwind CSS v4.3.5**, dan **TypeScript 6.0.3 (Strict Mode)** dengan dukungan Progressive Web App (**Serwist v9.6.0**), **Google SEO & Metadata Templates**, **XSS-safe JSON-LD**, cookie-based i18n tanpa prefix URL, **ID Security Suite**, dan **Proxy Security Guards**.

Dioptimalkan dengan **Bun v1.4.4**, **ESLint v10**, **Prettier**, **Vitest + Bun Test**, **Playwright 1.66**, **GitHub Actions CI**, dan **Docker**.

> **Catatan Kompatibilitas:** `eslint-config-next@16.5.3` mensyaratkan `typescript >=4.8.4 <6.1.0`, sehingga proyek ini menggunakan **TypeScript 6.0.x**.

---

## 📊 Arsitektur Keamanan & Pengamanan ID

```mermaid
graph TD
    Req["HTTP Request"] --> Proxy["src/proxy.ts (Security Guards & Rate Limiter)"]
    Proxy -- "Probe / Scanner" --> Block403["403 Forbidden"]
    Proxy -- "Rate Limit Exceeded" --> Block429["429 Too Many Requests"]
    Proxy -- "Valid / SEO Routes Bypassed" --> App["Next.js App Router"]

    Input[("Input ID / Teks")] --> Decision{"Metode Keamanan"}
    Decision -- "Obfuscation (Sqids)" --> SqidsBlock["src/lib/obfuscator.ts"]
    SqidsBlock --> |"Encode (Positive Int)"| ObfHash["Hash ramah URL"]
    Decision -- "Encryption (AES-256-GCM)" --> ServerAction["src/app/demo-encryption/actions.ts"]
    ServerAction --> |"ENCRYPTION_KEY (32-byte)"| AESGCM["src/lib/crypto.ts (server-only)"]
    AESGCM --> |"Encrypt & Sign"| EncToken["URL-safe Base64 Token"]

    style Proxy fill:#1e293b,stroke:#475569,color:#fff
    style Block403 fill:#7f1d1d,stroke:#991b1b,color:#fff
    style Block429 fill:#78350f,stroke:#92400e,color:#fff
    style SqidsBlock fill:#312e81,stroke:#4338ca,color:#fff
    style AESGCM fill:#064e3b,stroke:#047857,color:#fff
```

---

## ✨ Fitur Utama

1. **Next.js 16.5.3 (App Router) & React 19.3.1**: Server Components sebagai default, dilengkapi fallback boundaries lengkap (`not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`).
2. **Tailwind CSS v4.3.5 & Theming**: Design tokens CSS variables (`@theme inline`, `@custom-variant dark`) dengan `ThemeSwitcher` (`next-themes`) untuk mode Light, Dark, dan System.
3. **Serwist PWA v9.6.0**: Service worker offline-first (`src/app/sw.ts`), Web App Manifest env-driven (`src/app/manifest.ts`), serta ikon PNG (`192x192`, `512x512`) dan SVG.
4. **Google SEO & Metadata Templates**:
   - Template siap pakai di `src/lib/seo.ts`: `createRootMetadata`, `createPageMetadata`, `createArticleMetadata`, dan `createNoIndexMetadata`.
   - Komponen `<JsonLd>` XSS-safe (`src/app/_components/json-ld.tsx`) yang meng-escape `<` menjadi `\u003c`.
   - Generator Open Graph PNG `1200×630` (`src/app/opengraph-image.tsx` via `next/og`).
   - `src/app/sitemap.ts` dengan `lastModified` deterministik dan `src/app/robots.ts` yang memblokir rute privat/demo.
   - Dukungan verifikasi Google Search Console melalui `GOOGLE_SITE_VERIFICATION` (server-only).
5. **Cookie-Based Native i18n**: Lokalisasi via cookie `NEXT_LOCALE` tanpa prefix URL `[lang]`, mendukung Bahasa Indonesia (`id`, default) dan Inggris (`en`).
6. **Security & Observability**:
   - Security Headers, CSP, `reactStrictMode: true`, dan optimasi gambar `AVIF`/`WebP` di `next.config.ts`.
   - `src/proxy.ts`: filter probe path sensitif, filter bot scanner berbahaya, dan in-memory tiered rate limiter (IPv4/IPv6 + batas kapasitas store) dengan pengecualian rute SEO/crawler (`robots.txt`, `sitemap.xml`, `opengraph-image`, `twitter-image`).
   - ID Security Suite: `Sqids` (obfuscation integer) dan `AES-256-GCM` (`server-only` authenticated encryption).
   - Startup env validation (`src/instrumentation.ts` + `src/lib/env.ts`) dan endpoint `GET /api/health`.
7. **AI-Ready Workflow (`prompt_ai/`)**: Template generik `prompt.md`, `requirement.md`, dan `plan/plan.md` dilengkapi **Gate 0 (Pre-Flight Check & Re-konfirmasi)** serta aturan cleanup otomatis setelah proyek riil selesai.
8. **Testing, Formatting, CI & Docker**: Bun Test + Vitest (`75` unit/E2E tests), Playwright `1.66`, Prettier, ESLint v10, `tsc --noEmit`, GitHub Actions (`.github/workflows/ci.yml`), dan multi-stage `Dockerfile` dengan `HEALTHCHECK`.

---

## 📁 Struktur Folder Utama

```text
Init-nextjs/
├── .github/workflows/             # Pipeline CI (Typecheck, Format, Lint, Test, Build)
├── cli/                           # CLI helper lokal (bun run cli)
├── e2e/                           # Integration workflow test suite
├── playwright/                    # Real-browser E2E suite (Playwright)
├── public/                        # Aset statis, ikon PWA (PNG & SVG), sw.js (hasil build)
├── prompt_ai/                     # Template prompt generik AI (hapus setelah proyek riil selesai)
│   ├── plan/plan.md               # Atomic execution plan dengan Gate 0
│   ├── prompt.md                  # System prompt + aturan & safety guard
│   └── requirement.md             # Template requirement proyek ([ISI: ...])
├── src/
│   ├── app/
│   │   ├── _components/           # Shared UI (ErrorFallback, JsonLd, LanguageSwitcher, ThemeSwitcher)
│   │   ├── api/health/route.ts    # Endpoint healthcheck (GET /api/health)
│   │   ├── demo-encryption/       # Halaman demo Sqids & AES-256-GCM (hapus saat produksi)
│   │   ├── error.tsx              # Route-segment error boundary
│   │   ├── favicon.ico
│   │   ├── global-error.tsx       # Root document error boundary
│   │   ├── globals.css            # Tailwind v4 (@custom-variant dark & @theme inline)
│   │   ├── layout.tsx             # Root Layout (createRootMetadata, ThemeProvider, Organization JSON-LD)
│   │   ├── loading.tsx            # Streaming Suspense fallback skeleton
│   │   ├── manifest.ts            # Web App Manifest PWA (env-driven)
│   │   ├── not-found.tsx          # Custom 404 page (i18n)
│   │   ├── opengraph-image.tsx    # Generator Open Graph PNG 1200x630 (next/og)
│   │   ├── page.tsx               # Homepage (i18n, WebSite JSON-LD, Image preload)
│   │   ├── providers.tsx          # ThemeProvider (next-themes) & PwaProvider (Serwist)
│   │   ├── robots.ts              # Generator robots.txt
│   │   ├── sitemap.ts             # Generator sitemap.xml (lastModified deterministik)
│   │   └── sw.ts                  # Service Worker (Serwist)
│   ├── dictionaries/              # Berkas terjemahan (id.json, en.json)
│   ├── i18n/config.ts             # Konfigurasi locale & tipe Locale
│   ├── lib/
│   │   ├── __tests__/             # Unit test suites (crypto, env, i18n, obfuscator, proxy, rate-limiter, seo)
│   │   ├── crypto.ts              # Enkripsi/dekripsi AES-256-GCM (server-only)
│   │   ├── dictionaries.ts        # Dictionary loader (server-only)
│   │   ├── env.ts                 # Validasi runtime environment variables (server-only)
│   │   ├── i18n-actions.ts        # Server Action pengubah cookie NEXT_LOCALE
│   │   ├── i18n-server.ts         # Helper locale & dictionary (server-only)
│   │   ├── obfuscator.ts          # Obfuscation integer (Sqids)
│   │   ├── rate-limiter.ts        # In-memory tiered rate limiter (IPv4/IPv6 + store cap)
│   │   ├── security-guards.ts     # Probe path & malicious bot detector
│   │   └── seo.ts                 # Metadata Templates, JSON-LD builders & XSS serializer
│   ├── instrumentation.ts         # Hook validasi environment saat startup Node.js
│   └── proxy.ts                   # Middleware keamanan & rate limiting (exclude rute SEO)
├── .dockerignore
├── .env                           # Single environment file (dev placeholder)
├── .prettierrc
├── AGENTS.md                      # Aturan AI Agent (Next.js 16.5+ & Skills)
├── CODE_OF_CONDUCT.md             # Kode etik komunitas (Contributor Covenant v2.1)
├── Dockerfile                     # Multi-stage production container
├── GUIDELINE.md                   # Standar arsitektur, SEO & coding proyek
├── LICENSE                        # Lisensi Apache-2.0
├── SECURITY.md                    # Kebijakan keamanan & pelaporan kerentanan
├── bunfig.toml
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── playwright.config.ts
├── serwist.config.mjs             # Build service worker (Serwist)
├── test-setup.ts
└── tsconfig.json
```

---

## 🛠️ Panduan Pengembangan

### Prasyarat

Pasang **Bun** (≥ 1.3; direkomendasikan **1.4.4+**).

### 1. Instalasi & Development

```bash
bun install
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk real-browser E2E pertama kali, pasang Chromium Playwright:

```bash
bunx playwright install chromium
```

### 2. Verifikasi & Testing

```bash
bun run typecheck      # TypeScript typecheck
bun run format:check   # Cek formatting Prettier
bun run format         # Auto-format Prettier
bun run lint           # ESLint (0 error & 0 warning)
bun test               # Seluruh unit & integration tests
bun run test:e2e       # E2E workflow tests
bun run build          # Production build + Serwist Service Worker
bun run test:browser   # Real-browser E2E Playwright (membutuhkan build)
bun run cli            # CLI helper lokal
```

### 3. Menjalankan dengan Docker

```bash
docker build -t amir-app .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_APP_URL="https://domainanda.com" \
  -e ENCRYPTION_KEY="<32-byte-secret>" \
  amir-app
```

---

## 🔍 Panduan SEO & Metadata Templates

Gunakan template di `@/lib/seo` agar `title.template` dari Root Layout bekerja konsisten tanpa duplikasi nama situs:

```typescript
// src/app/about/page.tsx
import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();

  return createPageMetadata({
    title: "Tentang Kami",
    description: "Informasi lengkap mengenai produk dan tim kami.",
    locale,
    pathname: "/about",
  });
}
```

Tersedia juga `createRootMetadata()` (root layout), `createArticleMetadata()` (`og:type="article"`), dan `createNoIndexMetadata()` (rute privat/utilitas). Untuk structured data aman dari XSS:

```tsx
import { JsonLd } from "@/app/_components/json-ld";
import { generateBreadcrumbJsonLd } from "@/lib/seo";

return (
  <JsonLd
    data={generateBreadcrumbJsonLd([
      { name: "Beranda", pathname: "/" },
      { name: "Tentang", pathname: "/about" },
    ])}
  />
);
```

> **Catatan OG Image:** Jangan mengisi `openGraph.images` atau `twitter.images` ke path mati/`[]`/`undefined` agar Next.js otomatis memakai `src/app/opengraph-image.tsx`.

---

## 🌐 Panduan i18n (Cookie-Based)

Pengaturan bahasa memakai cookie `NEXT_LOCALE` tanpa mengubah URL path:

```typescript
import { getCurrentDictionary } from "@/lib/i18n-server";

export default async function Page() {
  const { locale, dict } = await getCurrentDictionary();

  return <h1>{dict.home.title}</h1>;
}
```

Tambahkan key baru secara sinkron di `src/dictionaries/id.json` dan `src/dictionaries/en.json`. Komponen `LanguageSwitcher` dan `ThemeSwitcher` sudah tersedia di `src/app/_components/`, tetapi defaultnya disembunyikan di UI utama sampai diminta eksplisit.

---

## 🔒 Panduan ID Security Suite

```typescript
// 1. Obfuscation integer ramah URL (Sqids — bukan enkripsi kriptografis!)
import { obfuscateId, deobfuscateId } from "@/lib/obfuscator";
const hash = obfuscateId(10543);
const originalId = deobfuscateId(hash);

// 2. Enkripsi terautentikasi server-only (AES-256-GCM)
import { encrypt, decrypt } from "@/lib/crypto";
const token = encrypt("user-1234-uuid-secret");
const plainText = decrypt(token); // null bila dimanipulasi / key salah
```

---

## 🚀 Konfigurasi Environment Variables

Proyek ini memakai **1 file `.env` tunggal** (tanpa `.env.local`, `.env.development`, `.env.production`, maupun `.env.example`). Secret server wajib **tanpa** prefix `NEXT_PUBLIC_`.

> **Checklist Sebelum Produksi:**
>
> 1. Ganti placeholder `ENCRYPTION_KEY` dengan kunci acak **tepat 32 byte UTF-8** (pakai `git update-index --skip-worktree .env` atau secret manager platform deployment agar tidak ter-commit).
> 2. Set `NEXT_PUBLIC_APP_URL` ke domain HTTPS produksi.
> 3. Hapus `src/app/demo-encryption/`, link `Demo Page` di `src/app/page.tsx`, entri `/demo-encryption/` di `src/app/robots.ts`, dan test demo di `e2e/app.test.ts` serta `playwright/app.browser.ts`.
> 4. Jika menggunakan `prompt_ai/` untuk membangun proyek riil, hapus folder `prompt_ai/` setelah seluruh verifikasi lulus.

### Variabel Utama:

- `NEXT_PUBLIC_APP_URL`: URL utama situs (dipakai metadata, canonical, sitemap, OG image, robots).
- `NEXT_PUBLIC_SITE_TITLE` / `NEXT_PUBLIC_SITE_DESCRIPTION`: metadata dasar situs.
- `NEXT_PUBLIC_SITE_KEYWORDS`: kata kunci SEO default dipisahkan koma (opsional).
- `NEXT_PUBLIC_TWITTER_HANDLE`: handle Twitter/X, mis. `@amirapp` (opsional).
- `GOOGLE_SITE_VERIFICATION`: token verifikasi Google Search Console (server-only, opsional).
- `ENCRYPTION_KEY`: kunci rahasia **tepat 32 byte UTF-8** untuk AES-256-GCM (server-only).
- `SQIDS_ALPHABET`: alfabet kustom minimal 3 karakter unik untuk Sqids (server-only).

---

## 📚 Dokumentasi & Kebijakan

- **Pedoman Arsitektur & Coding:** [GUIDELINE.md](GUIDELINE.md)
- **Aturan AI Agent:** [AGENTS.md](AGENTS.md)
- **Kode Etik Komunitas:** [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- **Kebijakan Keamanan & Pelaporan Kerentanan:** [SECURITY.md](SECURITY.md)
- **Lisensi:** [Apache License 2.0](LICENSE) — Copyright 2026 Muhammad Faisal Amir
