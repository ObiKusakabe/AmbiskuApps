# AmbisKu Screen Map (24 Layar -> Route & Modul Vue)

Pemetaan seluruh 24 layar dari Master Prototype (`390 x 844`) ke struktur kode `src/`.

| Kode | Nama Layar | Route / Tipe | Target File | Sticky Shell | Status |
|---|---|---|---|---|---|
| `F-00` | Splash Screen | `/splash` | `src/views/auth/SplashView.vue` | Fullscreen | Planned (Batch 1) |
| `F-01A` | Masuk (Login) | `/login` | `src/views/auth/LoginView.vue` | Fullscreen | Planned (Batch 1) |
| `F-01B` | Daftar (Register) | `/register` | `src/views/auth/RegisterView.vue` | Sticky TopHeader | Planned (Batch 1) |
| `F-02` | Beranda (Dashboard) | `/tabs/home` | `src/views/home/HomeView.vue` | Hide-on-scroll Header + Sticky TabBar | Shell Ready |
| `M-09` | Drawer Menu | Drawer / Modal | `src/components/modals/DrawerMenuModal.vue` | Full-height Left Drawer | Planned (Batch 1) |
| `F-03` | Local Vault (Laci Digital) | `/tabs/vault` | `src/views/vault/VaultView.vue` | Hide-on-scroll Header + Sticky TabBar | Shell Ready |
| `F-03B` | Detail Folder Matkul | `/vault/:courseId` | `src/views/vault/CourseDetailView.vue` | Sticky TopHeader + Sticky TabBar | Planned (Batch 2) |
| `M-01` | Popup Auto-Capture PDF | Center Modal | `src/components/modals/AutoCaptureModal.vue` | Centered Dialog | Planned (Batch 2) |
| `F-05` | Focus Room (Siap) | `/tabs/focus` | `src/views/focus/FocusView.vue` | Hide-on-scroll Header + Sticky TabBar | Shell Ready |
| `F-05B` | Focus Room (Berjalan) | `/tabs/focus` (active state) | `src/views/focus/FocusView.vue` | Hide-on-scroll Header + Sticky TabBar | Planned (Batch 2) |
| `M-05` | Modal Sesi Selesai & Klaim Koin | Center Modal | `src/components/modals/SessionCompleteModal.vue` | Centered Dialog | Planned (Batch 2) |
| `M-06` | Magic AI Bottom Sheet | Bottom Sheet | `src/components/modals/MagicAiSheet.vue` | Bottom Sheet (`y=bottom`) | Planned (Batch 3) |
| `F-08` | AI Study Room - Ringkasan | `/ai/:fileId/summary` | `src/views/ai/AiStudyRoomView.vue` | Sticky Top Shell + Sticky BottomBar | Planned (Batch 3) |
| `F-08B` | AI Study Room - Flashcard Depan | `/ai/:fileId/flashcard` | `src/views/ai/AiStudyRoomView.vue` | Sticky Top Shell + Sticky BottomBar | Planned (Batch 3) |
| `F-08C` | AI Study Room - Flashcard Belakang | `/ai/:fileId/flashcard` (flipped) | `src/views/ai/AiStudyRoomView.vue` | Sticky Top Shell + Sticky BottomBar | Planned (Batch 3) |
| `F-09` | AI Study Room - Kuis | `/ai/:fileId/quiz` | `src/views/ai/AiStudyRoomView.vue` | Sticky Top Shell + Sticky BottomBar | Planned (Batch 3) |
| `F-09B` | AI Study Room - Skor Akhir | `/ai/:fileId/quiz-result` | `src/views/ai/AiStudyRoomView.vue` | Sticky Top Shell + Sticky BottomBar | Planned (Batch 3) |
| `F-06` | Daftar Tugas | `/tabs/tasks` | `src/views/tasks/TasksView.vue` | Hide-on-scroll Header + Sticky TabBar | Shell Ready |
| `M-02` | Modal Tambah Tugas & Pengingat | Full Modal | `src/components/modals/AddTaskModal.vue` | Sticky Header + Sticky BottomCTA | Planned (Batch 4) |
| `F-10` | Pengingat Tugas | `/reminders` | `src/views/tasks/RemindersView.vue` | Sticky TopHeader | Planned (Batch 4) |
| `F-07` | Profil & Leaderboard | `/tabs/profile` | `src/views/profile/ProfileView.vue` | Hide-on-scroll Header + Sticky TabBar | Shell Ready |
| `F-11` | Pengaturan (+ Setup API Key AI) | `/settings` | `src/views/profile/SettingsView.vue` | Sticky TopHeader | Planned (Batch 4) |
| `F-12` | Keamanan & Logout | `/security` | `src/views/profile/SecurityView.vue` | Sticky TopHeader | Planned (Batch 4) |
| `M-08` | Modal Konfirmasi Logout | Center Modal | `src/components/modals/LogoutConfirmModal.vue` | Centered Dialog | Planned (Batch 4) |

## Urutan Batch Eksekusi yang Disarankan (untuk Orchestrator)
1. **Batch 1 (Auth + Beranda + Drawer):** `F-00`, `F-01A`, `F-01B`, `F-02` penuh (Hero Ring + Grid 2x2 + Carousel 4 Matkul + Tugas Prioritas), dan `M-09`.
2. **Batch 2 (Local Vault + Focus Room):** `F-03`, `F-03B`, `M-01`, `F-05` & `F-05B` (Pomodoro timer nyata + Strict Mode + Ambient Sound), dan `M-05`.
3. **Batch 3 (Magic AI + PDF->Markdown):** `M-06`, `F-08`..`F-09B`, integrasi PDF-to-Markdown client, dan Hybrid Magic AI (1x Free Trial + BYOK Google AI Studio).
4. **Batch 4 (Tasks + Profile + Settings BYOK):** `F-06`, `M-02`, `F-10`, `F-07`, `F-11` (termasuk panduan step-by-step Google AI Studio API key), `F-12`, dan `M-08`.
