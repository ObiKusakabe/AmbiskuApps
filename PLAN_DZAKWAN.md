# PLAN_DZAKWAN.md - Blueprint Refactor & Build (AI-Agnostic, Branch `dev-dzakwan`)

Dokumen ini adalah blueprint **siap pakai untuk semua jenis AI**: **Antigravity (Gemini Helium Medium)**, **Claude Web**, **Gemini Web**, maupun **ChatGPT Web**. Dirancang khusus untuk **merapikan kode `FocusView.vue` yang sudah dibuat Dzakwan (commit `68d6633`)** sekaligus membangun layar yang belum selesai (`M-05`, `F-12`, `M-08`) agar 100% menyatu dengan token warna, store Offline-First, dan modul teman satu tim.

- **Pemilik Modul:** Dzakwan Alif
- **Branch Git:** `dev-dzakwan` (repo `AmbiskuApps`)
- **Tech Stack:** Ionic 8 + Vue 3 (`<script setup lang="ts">`) + TypeScript strict + Vite + Capacitor + Pinia + Tailwind CSS (`preflight: false`) + `lucide-vue-next`
- **Cakupan Modul (4 file/layar):**
  1. `M-05` Modal Sesi Selesai & Klaim Koin (`src/components/modals/SessionCompleteModal.vue`)
  2. `F-05` & `F-05B` Refactor Focus Room (`src/views/focus/FocusView.vue`)
  3. `M-08` Modal Konfirmasi Logout (`src/components/modals/LogoutConfirmModal.vue`)
  4. `F-12` Keamanan & Logout (`src/views/profile/SecurityView.vue` + route `/security`)

---

## 1. Hasil Audit Commit Dzakwan Saat Ini (`68d6633`)

Logika timer Pomodoro di `src/views/focus/FocusView.vue` (837 baris) **sudah bagus dan jalan** (`startTimer`, `pauseTimer`, `finishSession`, `resetTimer`, cleanup `onUnmounted`). **Pertahankan logika timer tersebut**, tetapi perbaiki **7 gap** berikut agar menyatu dengan arsitektur kelompok:

1. **Warna & shadow masih perkiraan CSS manual:** masih memakai `#202020`, `#e2d7ff`, `#b5f15b`, `#ffdc00`, `0 3px 0` -> wajib diganti ke 20 token resmi & utility class `.neo-*` dari `src/theme/tokens.css`.
2. **Reward & sesi belum tersambung ke store:** klik `Klaim +10 Koin` masih menambah `ref(0)` lokal -> wajib memanggil `useAppStore().addCoins(10)` dan mencatat riwayat sesi di `localStore.ts`.
3. **Materi & checklist masih hardcoded (`Pemrograman`, `Basis Data`):** wajib disinkronkan dengan `useTaskStore` (milik Ardelia, dengan fallback aman bila branch Ardelia belum di-merge) dan 4 matkul resmi (`Manajemen Pemasaran`, `Sistem Informasi`, `Riset Operasi`, `Kewirausahaan`).
4. **Masih memakai emoji mentah** (`🛡`, `🔒`, `🏅`, `🪙`, `🔥`) -> wajib diganti ikon `lucide-vue-next`.
5. **Modal selesai sesi masih inline** di `FocusView.vue` -> wajib dipisah ke `src/components/modals/SessionCompleteModal.vue` (`M-05`).
6. **Header belum hide-on-scroll** (`@ionScroll`) dan label koin masih `+10 Koin AI` -> ubah menjadi `+10 Koin Ambis`.
7. **Layar esensial belum dibuat:** `F-12` (`SecurityView.vue`, route `/security`) dan `M-08` (`LogoutConfirmModal.vue`).

> **Catatan Ambient Sound (MVP):** Untuk saat ini chip suara (`Hening`, `Hujan`, `Kafe`, `Lo-Fi`, `Perpus`) cukup berupa **state pilihan UI + disimpan di `localStore.ts`** (`focusPreferredSound`). Sintesis audio Web Audio API nyata akan ditampung di backlog integrasi akhir (Roby).

---

## 2. Cara Pakai Cepat (Copy-Paste Prompt Pembuka)

### Opsi A: Jika memakai Antigravity / AI IDE (bisa baca file lokal)
> Baca penuh `docs/plans/PLAN_DZAKWAN.md`. Pastikan posisi Git ada di branch `dev-dzakwan` dan sudah mengambil fondasi terbaru dari `dev`. Kerjakan **hanya 1 batch per giliran**, mulai dari **Batch 1 (`M-05 SessionCompleteModal.vue`)**. Setelah setiap batch selesai, jalankan `npm run build` untuk memastikan `vue-tsc --noEmit && vite build` lulus 0 error, lalu wajib cetak blok `HANDOFF SNAPSHOT` dan daftar file yang perlu saya bawa jika sesi mendekati limit atau saya pindah ke AI lain.

### Opsi B: Jika memakai Claude Web / Gemini Web / ChatGPT Web (tidak bisa baca file lokal)
Upload/tempel isi penuh file `PLAN_DZAKWAN.md` ini (dan saat masuk Batch 2, tempelkan juga isi `src/views/focus/FocusView.vue` kamu saat ini), lalu copy-paste prompt ini:
> Kamu adalah senior frontend engineer untuk aplikasi mobile AmbisKu (Ionic 8 + Vue 3 `<script setup lang="ts">` + TypeScript strict + Pinia + Tailwind CSS `preflight: false`). Ikuti seluruh hasil audit, kontrak token warna, tipe TypeScript, dan aturan desain yang tertanam di dokumen `PLAN_DZAKWAN.md` ini. Karena kamu tidak bisa membaca repo lokal, kerjakan **hanya 1 batch per pesan** dimulai dari **Batch 1 (`M-05 SessionCompleteModal.vue`)**. Berikan **isi file UTUH** siap copy-paste di chat dengan path file lengkap (dilarang memotong kode dengan komentar seperti `// ... sisa kode sama`). Di akhir setiap balasan, wajib cetak blok `HANDOFF SNAPSHOT` serta daftar lengkap apa saja yang harus saya bawa jika chat ini mendekati limit atau saya ingin pindah ke AI lain.

---

## 3. Protokol Anti-Limit & Pindah AI (WAJIB DIPATUHI AI)

1. **Maksimal 1 Batch per Giliran:** Jangan menulis semua 4 file sekaligus dalam satu balasan agar output tidak terpotong.
2. **Wajib Cetak `HANDOFF SNAPSHOT` di Akhir Setiap Balasan:**
   ```markdown
   ### HANDOFF SNAPSHOT
   - Branch & Batch Terakhir Selesai: dev-dzakwan | Batch X
   - File yang Sudah Selesai:
     - [x] src/components/modals/SessionCompleteModal.vue
   - File Berikutnya (Belum Dikerjakan):
     - [ ] src/views/focus/FocusView.vue (refactor)
     - [ ] src/components/modals/LogoutConfirmModal.vue
     - [ ] src/views/profile/SecurityView.vue
     - [ ] src/router/index.ts (route /security)
   - Perubahan Router / Store yang Sudah Dilakukan: (sebutkan jika ada)
   - Status Build Terakhir: Lulus / Belum dijalankan / Gagal (tempel ringkasan error)
   - Catatan Penting untuk AI Berikutnya: (keputusan kecil / deviasi jika ada)
   ```
3. **Peringatan Proaktif Mendekati Limit / Pindah AI:**
   Jika percakapan sudah panjang, mulai terasa mendekati limit pesan/token, atau user berkata ingin pindah AI, AI **WAJIB** memberitahu user secara eksplisit untuk membawa **4 item ini** ke chat AI berikutnya:
   1. File `docs/plans/PLAN_DZAKWAN.md` ini (utuh).
   2. Blok `HANDOFF SNAPSHOT` terakhir dari balasan AI sebelumnya.
   3. Isi penuh file terakhir yang sedang dikerjakan (jika terpotong di tengah batch atau belum lulus build).
   4. Pesan error terminal utuh (jika `npm run build` gagal).

### Template Prompt Lanjut di AI Baru
```text
Lanjutkan refactor & pengerjaan modul AmbisKu branch dev-dzakwan berdasarkan PLAN_DZAKWAN.md terlampir.
Ini HANDOFF SNAPSHOT terakhir saya:
[TEMPEL HANDOFF SNAPSHOT TERAKHIR DI SINI]

(Opsional) Isi file terakhir / error build:
[TEMPEL JIKA ADA]

Kerjakan HANYA batch berikutnya yang belum selesai. Berikan kode file UTUH tanpa dipotong, dan tutup balasan dengan HANDOFF SNAPSHOT terbaru beserta pengingat file yang perlu dibawa jika mendekati limit.
```

---

## 4. Kontrak Desain & Kode Tertanam Langsung (Self-Contained)

### 4.1 Persiapan Git (Untuk AI IDE / Terminal Lokal)
```powershell
git checkout dev-dzakwan
git pull origin dev
```
> Jangan pernah menyalin atau commit file biner desain (`.png`, `.svg`, `.figcraft`) atau file `.env` ke dalam repo Git.

### 4.2 Acuan Visual 1:1 (File Lokal READ-ONLY)
- `Master_Prototype/png/M-05_Sesi_Selesai_Koin.png`
- `Master_Prototype/png/F-05_Focus_Room_Siap.png`
- `Master_Prototype/png/F-05B_Focus_Room_Berjalan.png`
- `Master_Prototype/png/M-08_Modal_Logout.png`
- `Master_Prototype/png/F-12_Keamanan_Logout.png`

### 4.3 20 CSS Tokens (`src/theme/tokens.css`)

| Token CSS | Hex | Penggunaan |
|---|---|---|
| `--ambis-canvas` | `#FAFAF9` | Latar belakang kanvas aplikasi |
| `--ambis-surface` | `#FFFFFF` | Permukaan kartu utama, modal, chip non-aktif |
| `--ambis-ink` | `#18181B` | Teks utama, outline `1.5px`, ikon, micro shadow `2px 2px` |
| `--ambis-muted` | `#52525B` | Teks sekunder |
| `--ambis-muted-hero` | `#3F3F46` | Teks deskripsi di atas permukaan kuning/pastel |
| `--ambis-track` | `#E4E4E7` | Track kosong pada ring timer & progress bar |
| `--ambis-hero-bg` | `#FFD600` | Ring timer aktif, chip suara aktif, tombol Jeda, badge koin |
| `--ambis-hero-soft` | `#FEF9C3` | Pill Strict Mode siap, banner status berjalan |
| `--ambis-fab-bg` | `#F97316` | Ring timer siap, pill Strict Mode aktif |
| `--ambis-pill-lime` | `#BEF264` | CTA utama (`Mulai Fokus`, `Selesai Sesi`, `Klaim`), banner aman `F-12`, checkbox aktif |
| `--ambis-cta-purple` | `#7C3AED` | Aksi Magic AI |
| `--ambis-danger` | `#FCA5A5` | Tombol `Keluar dari Akun`, `Ya, Keluar`, badge `M-08` |
| `--course-1-accent` / `surface` | `#7C3AED` / `#DDD6FE` | Manajemen Pemasaran (juga kartu `FOKUS SAAT INI`) |
| `--course-2-accent` / `surface` | `#0EA5E9` / `#7DD3FC` | Sistem Informasi |
| `--course-3-accent` / `surface` | `#A3E635` / `#BEF264` | Riset Operasi |
| `--course-4-accent` / `surface` | `#F97316` / `#FED7AA` | Kewirausahaan (juga pill `Streak`) |

### 4.4 Utility Classes (`src/theme/tokens.css`)
- `.neo-border` -> `border: 1.5px solid #18181B;`
- `.neo-shadow` -> `box-shadow: 2px 2px 0px #18181B;`
- `.neo-card` -> putih, `.neo-border`, `border-radius: 20px;` (flat)
- `.neo-badge-circle` -> `42px x 42px`, bulat, putih, `.neo-border`, `.neo-shadow`
- `.neo-btn-lime` -> `#BEF264`, teks `#18181B`, `.neo-border`, `.neo-shadow`, `border-radius: 999px`
- `.no-scrollbar` -> menyembunyikan scrollbar pada horizontal scroll strip

### 4.5 Aturan Wajib Soft Neo-Brutalism
1. **Zero Large Solid Black Fills:** Jangan pernah memberi latar `#18181B` pada tombol/kartu besar.
2. **Selective Micro Shadow:** `.neo-shadow` hanya untuk CTA utama, tombol `Jeda`/`Selesai Sesi`, dan circular badge fokus. Kartu besar tetap flat.
3. **Tailwind `preflight: false`:** Pada setiap `<button>`, tulis eksplisit `cursor-pointer`, `border-0` (atau `.neo-border`), `bg-*`, `m-0`, dan `p-*`.
4. **Sticky Bottom TabBar (`86px`):** `FocusView.vue` wajib memakai `class="ambis-scroll-body"` (`padding-bottom: 104px`).

### 4.6 Kontrak Modul Bersama yang Sudah Ada di Repo

```ts
// 1. src/services/storage/localStore.ts
export const localStore = {
  async get<T>(key: string, fallback: T): Promise<T>,
  async set<T>(key: string, data: T): Promise<void>,
  async remove(key: string): Promise<void>,
};

// 2. src/stores/useAppStore.ts
// useAppStore() returns:
// {
//   user: Ref<{ name, shortName, initials, major, semester, email, streakDays, totalFocusHours, aiCoins, ... }>,
//   courses: Ref<Course[]>,
//   hydrate: () => Promise<void>,
//   addCoins: (amount: number) => Promise<void>,
// }

// 3. src/stores/useTaskStore.ts (opsional dari branch dev-ardelia)
// Jika belum di-merge di dev-dzakwan, buat daftar materi & checklist fallback lokal yang cocok dengan 4 matkul resmi
// (Manajemen Pemasaran, Sistem Informasi, Riset Operasi, Kewirausahaan) agar build tetap lulus.
```

---

## 5. Spesifikasi Layar 1:1 dalam 4 Batch Kecil

### Batch 1: `M-05` Modal Sesi Selesai & Klaim Koin
- **File Baru:** `src/components/modals/SessionCompleteModal.vue`
- **Acuan PNG:** `M-05_Sesi_Selesai_Koin.png`
- **Props:**
  - `isOpen: boolean`
  - `materialName: string`
  - `durationMinutes: number` (default `25`)
  - `streakDays: number` (default `8`)
- **Emits:**
  - `(e: 'close'): void`
  - `(e: 'claim', rating: string): void`
- **UI 1:1:**
  - `ion-modal` center dengan backdrop `bg-black/45`, kartu modal `rounded-[24px] neo-border bg-white p-5 max-w-[360px] w-full text-center`.
  - Lingkaran ikon atas: `h-16 w-16 rounded-full bg-[#FFD600] neo-border neo-shadow mx-auto flex items-center justify-center` berisi ikon `Award` (`lucide-vue-next`).
  - Judul `Sesi Fokus Selesai!` (`20px font-extrabold`).
  - Deskripsi `Kamu berhasil fokus ${durationMinutes} menit penuh pada ${materialName}.`.
  - 2 pill reward sejajar:
    - Kiri: `#FFD600 neo-border rounded-full px-3.5 py-1.5` ikon `Coins` + `+10 Koin Ambis`.
    - Kanan: `#FED7AA neo-border rounded-full px-3.5 py-1.5` ikon `Flame` + `Streak ${streakDays} Hari`.
  - Subjudul `Seberapa paham materinya?` (`12.5px font-extrabold`).
  - 3 kartu evaluasi sejajar (`grid grid-cols-3 gap-2`):
    - `Paham Banget` (ikon `CheckCircle2`, aktif `#BEF264 neo-border`)
    - `Lumayan` (ikon `CircleDot`, non-aktif putih `neo-border`)
    - `Perlu Review` (ikon `RotateCw`, non-aktif putih `neo-border`)
  - Tombol bawah full-width: `.neo-btn-lime w-full py-3.5 text-[13.5px]` -> `Klaim +10 Koin & Kembali`.

---

### Batch 2: `F-05` & `F-05B` Refactor Focus Room
- **File Modifikasi:** `src/views/focus/FocusView.vue`
- **Acuan PNG:** `F-05_Focus_Room_Siap.png` dan `F-05B_Focus_Room_Berjalan.png`
- **UI & Perilaku 1:1 (pertahankan logika timer yang sudah jalan):**
  - **Hide-on-Scroll Header (`@ionScroll`):** kiri judul `Ruang Fokus` (`22px font-extrabold`), kanan tombol pill `Strict Mode`:
    - Saat siap / non-aktif: `#FEF9C3 neo-border` ikon `Shield` + `Strict Mode`.
    - Saat berjalan & aktif: `#F97316 neo-border` titik putih kecil + `Strict Mode Aktif`.
  - **Kartu Fokus Saat Ini (`#DDD6FE neo-border rounded-[20px]`):** `FOKUS SAAT INI` (`10px font-bold uppercase`), nama materi/tugas aktif (`13.5px font-extrabold`), tombol kanan putih `Ganti` (`neo-border rounded-full px-3.5 py-1.5 text-[11.5px] font-bold`).
  - **SVG Circular Progress Timer Ring (`200px x 200px`):**
    - Track kosong: `#E4E4E7`.
    - Stroke aktif: `#F97316` saat Siap (`25:00`, subteks `Sesi ${sessionNumber} dari 3`); `#FFD600` saat Berjalan (pill `#FEF9C3 neo-border`: `Fokus Berjalan • +10 Koin`).
  - **Tombol Aksi Timer:**
    - Siap: `.neo-btn-lime min-w-[210px] py-3.5 text-[14px]` -> `Mulai Fokus`.
    - Berjalan: 2 tombol sejajar (`Jeda` `#FFD600 neo-border neo-shadow rounded-full` + `Selesai Sesi` `.neo-btn-lime`).
    - Jeda: `Lanjutkan` (`#FFD600 neo-border neo-shadow rounded-full`) + `Selesai Sesi` (`.neo-btn-lime`).
  - **Ambient Sound Strip (Full-bleed `-mx-5 flex gap-2 overflow-x-auto px-5 no-scrollbar`):**
    - 5 chip: `Hening` (aktif `#FFD600`), `Hujan`, `Kafe`, `Lo-Fi` (ikon `Lock`, disabled), `Perpus`.
    - Simpan pilihan ke `localStore.set('focusPreferredSound', sound.name)` (belum perlu audio MP3/Web Audio API di MVP).
  - **Kartu `Langkah Belajar Sesi Ini (done/total)` (`neo-card p-4`):**
    - Checklist custom kotak `20x20 rounded-[6px] neo-border` (`bg-[#BEF264]` + ikon `Check` saat dicentang, teks `line-through text-ambis-muted`).
  - **Sambung ke `SessionCompleteModal.vue` (`M-05`):**
    - Saat user menekan `Klaim +10 Koin & Kembali`, panggil `await appStore.addCoins(10)` dan simpan riwayat sesi ke `localStore.set('focusSessions', ...)`.
  - Wajib `class="ambis-scroll-body"` (`padding-bottom: 104px`).

---

### Batch 3: `M-08` Modal Konfirmasi Logout
- **File Baru:** `src/components/modals/LogoutConfirmModal.vue`
- **Acuan PNG:** `M-08_Modal_Logout.png`
- **Props:** `isOpen: boolean`
- **Emits:** `close`, `confirm`
- **UI 1:1:**
  - `ion-modal` center dengan backdrop `bg-black/45`, kartu `rounded-[24px] neo-border bg-white p-5 max-w-[356px] w-full text-center`.
  - Lingkaran ikon atas: `h-16 w-16 rounded-full bg-[#FCA5A5] neo-border neo-shadow mx-auto flex items-center justify-center` berisi ikon `LogOut`.
  - Judul `Keluar dari AmbisKu?` (`20px font-extrabold`).
  - Deskripsi: `Tenang, file PDF di Laci Digital dan daftar tugas lokalmu tetap tersimpan aman di perangkat. Kamu bisa masuk kembali kapan saja.`.
  - 2 tombol bawah sejajar (`grid grid-cols-2 gap-3`):
    - Kiri: `Batal` (`neo-border rounded-full bg-white py-3 font-extrabold text-[13px]`).
    - Kanan: `Ya, Keluar` (`neo-border neo-shadow rounded-full bg-[#FCA5A5] py-3 font-extrabold text-[13px] text-ambis-ink`).

---

### Batch 4: `F-12` Keamanan & Logout + Route `/security`
- **File Baru:** `src/views/profile/SecurityView.vue`
- **File Modifikasi:** `src/router/index.ts` (daftarkan route `/security`, `name: 'Security'`)
- **Acuan PNG:** `F-12_Keamanan_Logout.png`
- **UI 1:1:**
  - **Sticky TopHeader:** tombol Back bulat putih (`ArrowLeft` -> `/tabs/profile`) + judul `Keamanan & Logout` (`20px font-extrabold`).
  - **Hero Banner Lime (`#BEF264 neo-border rounded-[20px] p-4 flex items-center gap-3.5`):**
    - `.neo-badge-circle` berisi ikon `ShieldCheck`.
    - Judul `Akun & Data Terlindungi`, subjudul `Materi PDF dan tugasmu tersimpan aman secara lokal di perangkat ini.`.
  - **Section `Autentikasi Akun` (`neo-card divide-y divide-[#E4E4E7] overflow-hidden`):**
    - Baris 1: lingkaran pastel `#FEF9C3` + `Ubah Kata Sandi` + `ChevronRight` (membuka toast/modal ubah sandi ringan). **Keamanan Wajib:** DILARANG menyimpan password plain-text ke `localStore.ts` atau `localStorage`.
    - Baris 2: lingkaran pastel `#7DD3FC` + `Akun Google Terhubung` + pill lime `#BEF264 neo-border rounded-full px-3 py-0.5 text-[11px] font-bold` `Terhubung`.
  - **Section `Privasi & Perangkat` (`neo-card divide-y divide-[#E4E4E7] overflow-hidden`):**
    - Baris 1: `Perangkat Aktif: Android` + titik status lime `#A3E635 neo-border h-3 w-3 rounded-full`.
    - Baris 2: `Penyimpanan Lokal: 14.2 MB` + tombol link garis bawah `Bersihkan Cache`. **Keamanan Wajib:** Hanya hapus key `localStore.remove('fileClassifierCache')`. DILARANG memanggil `Preferences.clear()` atau `localStorage.clear()` agar `userGeminiApiKey`, `aiDocuments`, `tasks`, `appSettings`, dan `userProfile` tetap aman.
    - Baris 3: `Kebijakan Privasi Data` + `ChevronRight`.
  - **Tombol Destruktif Bawah:** full-width `#FCA5A5 neo-border neo-shadow rounded-full py-3.5 font-extrabold text-[14px]` dengan ikon `LogOut` + `Keluar dari Akun (Logout)` -> membuka `LogoutConfirmModal.vue` (`M-08`). Saat `confirm`, hapus flag sesi auth lokal dan navigasi ke `/login` (atau tampilkan toast aman jika branch Ardelia belum di-merge).
  - Footer: `AmbisKu v1.0.0 (MVP Ionic Vue)`.

---

## 6. Checklist Verifikasi Mandiri Sebelum PR ke `dev`

1. Jalankan `npm run build` (`vue-tsc --noEmit && vite build`), wajib exit code `0`.
2. Uji browser mobile viewport **`390 x 844`**:
   - `F-05` & `F-05B`: timer berjalan mundur, tombol `Jeda`/`Lanjutkan`/`Selesai Sesi` responsif, tidak ada emoji mentah tersisa, strip suara latar bisa digeser horizontal.
   - `M-05`: klaim `+10 Koin Ambis` benar-benar menambah saldo di `F-07 Profil` dan bertahan setelah refresh.
   - `F-12` & `M-08`: layout sesuai PNG, tombol `Bersihkan Cache` menampilkan toast tanpa merusak data, modal logout muncul dan berfungsi rapi.
3. Disiplin Git: pastikan tidak ada file `.png`, `.svg`, `.figcraft`, atau `.env` yang ikut ter-commit sebelum PR dari `dev-dzakwan` ke `dev`.
