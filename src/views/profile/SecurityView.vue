<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="security-page">
        <header class="security-header">
          <button class="back-button" @click="goBack">
            <ArrowLeft :size="22" />
          </button>

          <h1>Keamanan & Logout</h1>
        </header>

        <div class="security-content">
          <div class="security-hero">
            <div class="hero-icon">
              <ShieldCheck :size="30" />
            </div>
            <div>
              <h2>Akun & Data Terlindungi</h2>
              <p>
                Materi PDF dan tugasmu tersimpan aman
                secara lokal di perangkat ini.
              </p>
            </div>
          </div>

          <h3>Keamanan Akun</h3>
          <div class="security-card">
            <div class="security-row">
              <span>Ubah Kata Sandi</span>
              <ChevronRight :size="20" />
            </div>

            <div class="security-row">
              <span>Akun Google Terhubung</span>
              <span class="connected">Terhubung</span>
            </div>
          </div>

          <h3>Privasi & Perangkat</h3>
          <div class="security-card">
            <div class="security-row">
              <span>Perangkat Aktif: Android</span>
              <span class="status-dot"></span>
            </div>

            <div class="security-row">
              <span>Penyimpanan Lokal: 14.2 MB</span>
              <button class="clear-button" @click="clearCache">
                Bersihkan Cache
              </button>
            </div>

            <div class="security-row">
              <span>Kebijakan Privasi Data</span>
              <ChevronRight :size="20" />
            </div>
          </div>

          <button class="logout-button" @click="showLogout = true">
            <LogOut :size="20" />
            Keluar dari Akun (Logout)
          </button>

          <p class="version">AmbisKu v1.0.0 (MVP Ionic Vue)</p>
        </div>
      </div>

      <LogoutConfirmModal
        :is-open="showLogout"
        @close="showLogout = false"
        @confirm="handleLogout"
      />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent } from '@ionic/vue';
import {
  ArrowLeft,
  ShieldCheck,
  ChevronRight,
  LogOut,
} from 'lucide-vue-next';

import LogoutConfirmModal from '@/components/modals/LogoutConfirmModal.vue';
import { localStore } from '@/services/storage/localStore';

const router = useRouter();
const showLogout = ref(false);

function goBack() {
  router.push('/tabs/profile');
}

async function clearCache() {
  await localStore.remove('fileClassifierCache');
  alert('Cache berhasil dibersihkan.');
}

async function handleLogout() {
  showLogout.value = false;

  // Proses logout akan disesuaikan dengan sistem autentikasi aplikasi.
  await router.replace('/');
}
</script>

<style scoped>
.security-page {
  min-height: 100%;
  padding: 20px 20px 32px;
  background: #fafaf9;
  color: #18181b;
}

.security-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
}

.security-header h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
}

.back-button {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #18181b;
  border-radius: 50%;
  background: white;
  color: #18181b;
  cursor: pointer;
}

.security-content h3 {
  margin: 24px 0 12px;
  font-size: 14px;
  font-weight: 800;
}

.security-hero {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 2px solid #18181b;
  border-radius: 20px;
  background: #bef264;
}

.hero-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #18181b;
  border-radius: 50%;
  background: white;
}

.security-hero h2 {
  margin: 0 0 5px;
  font-size: 14px;
  font-weight: 800;
}

.security-hero p {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
}

.security-card {
  overflow: hidden;
  border: 2px solid #18181b;
  border-radius: 16px;
  background: white;
}

.security-row {
  min-height: 54px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px;
  border-bottom: 1px solid #e4e4e7;
  font-size: 12px;
  font-weight: 700;
}

.security-row:last-child {
  border-bottom: none;
}

.connected {
  padding: 5px 10px;
  border: 1px solid #18181b;
  border-radius: 20px;
  background: #bef264;
  font-size: 11px;
}

.status-dot {
  width: 12px;
  height: 12px;
  border: 1px solid #18181b;
  border-radius: 50%;
  background: #a3e635;
}

.clear-button {
  padding: 4px 0;
  border: none;
  background: transparent;
  color: #7c3aed;
  font-size: 11px;
  font-weight: 800;
  text-decoration: underline;
  cursor: pointer;
}

.logout-button {
  width: 100%;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-top: 28px;
  border: 2px solid #18181b;
  border-radius: 999px;
  background: #fca5a5;
  color: #18181b;
  box-shadow: 0 4px 0 #18181b;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}

.version {
  margin-top: 24px;
  color: #71717a;
  font-size: 11px;
  text-align: center;
}
</style>
