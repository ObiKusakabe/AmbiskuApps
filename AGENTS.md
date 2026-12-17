# AGENTS.md - Panduan Kerja AI Orchestrator & Kontributor `AmbiskuApps`

Dokumen ini menjadi pegangan utama bagi agen AI (Antigravity Orchestrator) dan anggota Kelompok 2 saat membangun fitur **AmbisKu**.

## 1. Tech Stack & Konvensi Kode
- **Framework:** Ionic 8 + Vue 3 (`<script setup lang="ts">`) + TypeScript strict.
- **Bundler & Runtime:** Vite + Capacitor (`@capacitor/core`, `preferences`, `filesystem`, `haptics`, `status-bar`).
- **State:** Pinia (`src/stores/`), wajib **Offline-First** dengan abstraksi `src/services/storage/localStore.ts`.
- **Styling:** Tailwind CSS (dengan `preflight: false` agar tidak bentrok dengan Ionic) + CSS Variables di `src/theme/tokens.css`.
- **Icons:** `lucide-vue-next` untuk navigasi/kontrol, dan custom inline SVG duotone untuk focal badge `42x42` pada kartu mata kuliah.

## 2. Aturan Ketat Design System (Soft Neo-Brutalism)
Lihat detail penuh di [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md):
1. **Zero Large Solid Black Fills:** Warna `#18181B` (`--ambis-ink`) hanya dipakai untuk teks, outline `1.5px`, ikon, dan micro hard shadow `2px 2px 0px #18181B`. Jangan pernah membuat tombol atau kartu besar berlatar hitam pekat.
2. **Selective Micro Shadow:** Hanya gunakan `.neo-shadow` (`2px 2px 0px #18181B`) pada elemen fokus (CTA utama, circular icon badge `42x42`, dan FAB tengah). Kartu besar (`.neo-card`, `.neo-hero-card`) tetap flat tanpa drop shadow berat.
3. **Aesthetic Breathing Room:** Item stat sekunder (seperti grid 2x2 mini progress rings di Beranda) dibuat borderless langsung di atas kanvas `#FAFAF9`.
4. **WCAG Contrast:** Teks `#18181B` di atas Lime `#BEF264`, Kuning `#FFD600`, dan Oren `#F97316`; teks `#FFFFFF` di atas Ungu `#7C3AED`.
5. **Mobile Viewport & Sticky Navigation:** Semua layar didesain untuk viewport mobile `390 x 844`. Layar bertab memakai `BottomTabBar` sticky di bawah (`86px`) dengan `padding-bottom: 104px` pada konten scroll.

## 3. Alur Kerja Modular (Hierarchical Planner-Executor)
- Kerjakan implementasi per batch/modul fitur sesuai urutan di [`docs/SCREEN_MAP.md`](./docs/SCREEN_MAP.md) (jangan mengubah 15+ layar sekaligus dalam satu pass tanpa verifikasi).
- Sebelum menganggap sebuah batch selesai:
  1. Jalankan `npm run build` (memastikan `vue-tsc --noEmit` dan `vite build` 100% lulus tanpa error).
  2. Uji tampilan di browser mobile viewport `390 x 844` untuk mengecek layout, overflow scroll horizontal/vertikal, dan kontras warna.
- **Git Discipline:**
  - Jangan pernah commit secrets, `.env`, API key Gemini, atau file biner desain berat (`.figcraft`, SVG, PNG mockup).
  - Kerjakan fitur di branch anggota (`dev-ardelia`, `dev-cigra`, `dev-dzakwan`, `dev-noval`, `dev-roby`) lalu ajukan PR ke `dev`.

## 4. Peta Dokumen Referensi
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md): 20 token warna, tipografi, radius, dan perilaku header scroll.
- [`docs/SCREEN_MAP.md`](./docs/SCREEN_MAP.md): Pemetaan 24 layar (`F-00` s.d. `M-09`) ke route dan file Vue.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md): Arsitektur Offline-First, schema Supabase, dan alur Hybrid Magic AI (1x Free Trial + BYOK Google AI Studio).
