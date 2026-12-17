# AmbisKu

**Asisten Belajar Berbasis AI & Manajemen Waktu untuk Mahasiswa (Offline-First)**
Dikembangkan oleh **Kelompok 2**: Ardelia Naida Adha, Cigra Ramadhan Runaputra, Dzakwan Alif, Noval Nurhuda Wiratama, dan Roby Rachmat Firdaus.

## Tech Stack
- **Mobile Framework:** Ionic 8 + Vue 3 (`<script setup lang="ts">`) + TypeScript
- **Build Tool:** Vite
- **Native Runtime:** Capacitor (`@capacitor/core`, `preferences`, `filesystem`, `haptics`, `status-bar`)
- **State Management:** Pinia (Offline-First local persistence)
- **Styling:** Tailwind CSS + Soft Neo-Brutalism Design Tokens (`src/theme/tokens.css`)
- **Icons:** Lucide Vue Next + Custom Neo-Brutalist Duotone SVG
- **Planned Online Backend:** Supabase (PostgreSQL, Auth, Edge Functions) + Hybrid Magic AI (1x Free Trial + BYOK Google AI Studio)

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka browser di URL Vite yang muncul (disarankan pakai DevTools mobile viewport `390 x 844`).

```bash
# Type-check & production build
npm run build
```

## Dokumentasi Proyek
- [`AGENTS.md`](./AGENTS.md): Panduan kerja untuk AI Orchestrator & kontributor kode.
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md): 20 token warna Soft Neo-Brutalism, tipografi, radius, dan aturan visual.
- [`docs/SCREEN_MAP.md`](./docs/SCREEN_MAP.md): Pemetaan lengkap 24 layar (`F-00` s.d. `M-09`) ke route dan file Vue.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md): Arsitektur Offline-First, schema Supabase, dan alur Hybrid Magic AI (1x Free Trial + BYOK Google AI Studio).

## Alur Git Kelompok 2
- `main`: Branch rilis stabil.
- `dev`: Branch integrasi utama (semua fitur digabung di sini dulu).
- Branch kerja per anggota: `dev-ardelia`, `dev-cigra`, `dev-dzakwan`, `dev-noval`, `dev-roby`.
- Alur kerja: kerjakan fitur di branch masing-masing -> Pull Request ke `dev` -> setelah lolos review dan `npm run build`, merge ke `main`.
