# AmbisKu Architecture: Offline-First + Supabase + Hybrid Magic AI

## 1. Prinsip Arsitektur (Offline-First Core)
Fitur inti AmbisKu (**Local Vault**, **Academic Task Manager**, dan **Focus Room Pomodoro**) harus berjalan 100% tanpa internet agar mahasiswa tetap produktif di ruang kelas/kampus yang sinyalnya tidak stabil:
- **Layer Lokal:** `@capacitor/preferences` (metadata, pengaturan, state ringan via `src/services/storage/localStore.ts`) + `@capacitor/filesystem` / IndexedDB (file PDF & hasil ekstraksi teks Markdown `.md`).
- **Layer Online (Target Backend - Supabase):**
  - **Supabase Auth:** Login/Register email dan Google OAuth.
  - **Supabase PostgreSQL:** Sinkronisasi profil, saldo Koin AI, Streak mingguan, Referral, dan Leaderboard berjenjang (`Kelasku`, `Angkatanku`, `Sekampus`).
  - **Supabase Edge Functions (Deno/TypeScript):** Proxy aman untuk **1x Free Trial Magic AI** (API key default aplikasi hanya hidup di server, tidak pernah ada di bundle client/APK) serta caching hasil kuis/ringkasan per hash dokumen.

## 2. Model Hybrid Magic AI (1x Free Trial + BYOK Google AI Studio)
Untuk menjaga biaya server aplikasi nyaris nol tanpa paywall langganan mahal:

```mermaid
flowchart TD
    A[User klik Magic AI: Ringkas / Flashcard / Kuis] --> B[Client ekstraksi PDF -> Markdown .md]
    B --> C{User punya API Key BYOK sendiri?}
    C -- Ya --> D[Panggil Gemini API langsung pakai key lokal user]
    C -- Tidak --> E{free_ai_trial_used == false?}
    E -- Ya --> F[Panggil Supabase Edge Function pakai App Default Key]
    F --> G[Tandai free_ai_trial_used = true di server & lokal]
    G --> H[Tampilkan hasil Ringkasan / Flashcard / Kuis]
    E -- Tidak --> I[Tampilkan Modal Panduan BYOK Google AI Studio]
    I --> J[User buat API key gratis di aistudio.google.com]
    J --> K[Tempel API key di F-11 Pengaturan -> simpan lokal di Capacitor Preferences]
    K --> D
    D --> H
```

### Aturan Keamanan BYOK & Free Trial
1. **1x Free Trial:** Validasi kuota 1x gratis dilakukan di sisi **Supabase Edge Function** berdasarkan `user_id` (kolom `profiles.free_ai_trial_used`), bukan hanya flag di client, supaya tidak bisa diakali dengan clear cache.
2. **BYOK Google AI Studio:** API key pribadi user disimpan **hanya di perangkat lokal user** via `@capacitor/preferences` (tidak dikirim/disimpan ke database publik).
3. **Panduan In-App:** Di `F-11 Pengaturan` (dan saat jatah 1x trial habis di `M-06 Magic AI Sheet`), tampilkan panduan singkat 4 langkah cara mendapatkan Gemini API Key gratis dari Google AI Studio + tombol "Uji Koneksi Key".

## 3. Rancangan Schema Relasional Supabase (Draft v1)
- `profiles`: `id (uuid)`, `full_name`, `email`, `major`, `semester`, `class_code`, `streak_days`, `ai_coins`, `free_ai_trial_used (bool default false)`, `referral_code`, `created_at`
- `courses`: `id`, `user_id`, `name`, `color_slot (1..4)`, `progress`, `updated_at`
- `tasks`: `id`, `user_id`, `course_id`, `title`, `task_type (individu|kelompok)`, `deadline_at`, `is_completed`, `updated_at`
- `subtasks`: `id`, `task_id`, `title`, `is_done`, `sort_order`
- `focus_sessions`: `id`, `user_id`, `task_id`, `duration_minutes`, `strict_mode`, `understanding_emoji`, `coins_earned`, `completed_at`
- `weekly_leaderboard` (SQL View): agregasi `focus_sessions` & `streak_days` per `class_code`, `semester`, dan kampus.
