# AmbisKu Design System (Soft Neo-Brutalism - Golden Master v2)

Seluruh token warna, ukuran, dan perilaku interaksi di bawah ini disinkronkan 1:1 dengan master prototype FigCraft (`390 x 844`).

## 1. Color Tokens (20 Semantic Variables di `src/theme/tokens.css`)

| Token CSS | Hex | Penggunaan |
|---|---|---|
| `--ambis-canvas` | `#FAFAF9` | Latar belakang kanvas aplikasi (warm off-white) |
| `--ambis-surface` | `#FFFFFF` | Permukaan kartu utama, modal, bottom bar, chip non-aktif |
| `--ambis-ink` | `#18181B` | Teks utama, outline `1.5px`, ikon, micro shadow `[2,2]` |
| `--ambis-muted` | `#52525B` | Teks sekunder, label tab tidak aktif |
| `--ambis-muted-hero` | `#3F3F46` | Teks deskripsi di atas permukaan kuning/pastel |
| `--ambis-track` | `#E4E4E7` | Track kosong pada progress ring & progress bar |
| `--ambis-hero-bg` | `#FFD600` | Hero card Beranda, pill tab aktif, chip filter aktif |
| `--ambis-hero-soft` | `#FEF9C3` | Banner info lembut, Strict Mode pill, referral card |
| `--ambis-fab-bg` | `#F97316` | Center FAB Fokus di `BottomTabBar`, progress timer |
| `--ambis-pill-lime` | `#BEF264` | CTA utama (`+ Folder`, `+ Tugas`, `Start`, `Mulai Fokus`) |
| `--ambis-cta-purple` | `#7C3AED` | Tombol aksi Magic AI (`+ AI`, `10 Koin`, badge AI) |
| `--ambis-danger` | `#FCA5A5` | Aksi destruktif lembut (konfirmasi logout / hapus) |
| `--course-1-accent` / `surface` | `#7C3AED` / `#DDD6FE` | Mata Kuliah 1: Manajemen Pemasaran |
| `--course-2-accent` / `surface` | `#0EA5E9` / `#7DD3FC` | Mata Kuliah 2: Sistem Informasi |
| `--course-3-accent` / `surface` | `#A3E635` / `#BEF264` | Mata Kuliah 3: Riset Operasi |
| `--course-4-accent` / `surface` | `#F97316` / `#FED7AA` | Mata Kuliah 4: Kewirausahaan |

## 2. Tipografi (`Plus Jakarta Sans`)
- **Page Title:** `22px` ExtraBold (`800`), `#18181B`
- **Section Heading:** `15px` Bold (`700`), `#18181B`
- **Card Title:** `13px-14px` Bold (`700`), `#18181B`
- **Body / Subtitle:** `12px-12.5px` Medium (`500`), `#52525B` / `#3F3F46`
- **Badge / Tab Label:** `10.5px-11.5px` SemiBold/Bold (`600-700`)

## 3. Bentuk, Outline & Shadow
- **Border standar:** `1.5px solid #18181B` (`.neo-border`).
- **Border radius:** Hero/Modal `24px` (`rounded-hero`), Card `20px` (`rounded-card`), Pill/Chip/CTA `999px` (`rounded-pill`).
- **Micro hard shadow:** `2px 2px 0px #18181B` (`.neo-shadow`) **hanya** untuk CTA utama, badge ikon `42x42` (`.neo-badge-circle`), dan FAB Oren. Kartu besar tetap flat.

## 4. Perilaku Scroll & Sticky Navigation
- **6 Layar Tab Utama (`F-02`, `F-03`, `F-05`, `F-05B`, `F-06`, `F-07`):**
  - `BottomTabBar` (`86px`) selalu sticky di bawah; konten scroll wajib punya `padding-bottom: 104px`.
  - Top Header memakai pola *Hide-on-Scroll-Down / Reveal-on-Scroll-Up* melalui `@ionScroll` pada `<ion-content :scroll-events="true">`.
- **Sub-halaman & Modal ber-tombol Back/Close:**
  - `TopHeader` tetap sticky di atas.
- **3 Horizontal Scroll Strips (Full-bleed `-mx-5 px-5 overflow-x-auto no-scrollbar`):**
  1. `F-02 Beranda`: Carousel 4 kartu Mata Kuliah (`134px x 148px`).
  2. `F-06 Daftar Tugas`: 5 Filter Chips (`Semua (4)`, `Manajemen Pemasaran`, `Sistem Informasi`, `Riset Operasi`, `Kewirausahaan`).
  3. `F-05` & `F-05B Focus Room`: 5 Ambient Sound Chips (`Hening`, `Hujan`, `Kafe`, `Lo-Fi`, `Perpus`).
