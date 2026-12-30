// Dijalankan oleh `serwist build` setelah `next build` (lihat script "build").
import { serwist } from "@serwist/next/config";

export default serwist({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  // Didaftarkan sebagai script klasik di PwaProvider, bukan module.
  esbuildOptions: { format: "iife" },
});
