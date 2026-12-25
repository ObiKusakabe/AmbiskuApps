<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-events="true">
      <div class="ambis-scroll-body px-5 pt-4">
        <header class="mb-5 flex items-center justify-between">
          <h1 class="m-0 text-[22px] font-extrabold text-ambis-ink">
            Profil
          </h1>
          <span class="neo-border rounded-pill bg-white px-3 py-1 text-[11.5px] font-bold text-ambis-ink">
            Offline-First
          </span>
        </header>

        <div class="neo-hero-card mb-4 p-4">
          <p class="m-0 text-[16px] font-extrabold text-ambis-ink">
            {{ appStore.user.name }}
          </p>
          <p class="mt-0.5 mb-0 text-[12px] text-ambis-muted-hero">
            {{ appStore.user.major }} • Semester {{ appStore.user.semester }}
          </p>
        </div>

        <div class="neo-card mb-4 p-4">
          <p class="m-0 text-[14px] font-bold text-ambis-ink">
            Status Magic AI
          </p>
          <p class="mt-1 mb-0 text-[12.5px] text-ambis-muted">
            {{
              appStore.userGeminiApiKey
                ? 'BYOK Google AI Studio aktif'
                : appStore.freeAiTrialUsed
                  ? '1x Free Trial terpakai. Pasang API Key Google AI Studio di Pengaturan.'
                  : 'Tersedia 1x Free Trial Magic AI untuk pengguna baru.'
            }}
          </p>
        </div>

        <!-- MENU KEAMANAN -->
        <button
          type="button"
          class="neo-card mb-4 flex w-full items-center justify-between p-4 text-left"
          @click="goToSecurity"
        >
          <div class="flex items-center gap-3">
            <div class="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ambis-ink bg-lime-200">
              <ShieldCheck :size="23" />
            </div>

            <div>
              <p class="m-0 text-[14px] font-extrabold text-ambis-ink">
                Keamanan & Logout
              </p>
              <p class="mt-1 mb-0 text-[11px] text-ambis-muted">
                Pengaturan keamanan dan privasi akun
              </p>
            </div>
          </div>

          <ChevronRight :size="21" />
        </button>

      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { useRouter } from 'vue-router';
import { ShieldCheck, ChevronRight } from 'lucide-vue-next';
import { useAppStore } from '@/stores/useAppStore';

const appStore = useAppStore();
const router = useRouter();

function goToSecurity() {
  router.push('/security');
}
</script>
