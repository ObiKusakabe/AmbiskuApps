<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-events="true">
      <div class="ambis-scroll-body px-5 pt-4">
        <header class="mb-5 flex items-center justify-between">
          <h1 class="m-0 text-[22px] font-extrabold text-ambis-ink">Profil</h1>
          <span class="neo-border rounded-pill bg-white px-3 py-1 text-[11.5px] font-bold text-ambis-ink">
            Offline-First
          </span>
        </header>

        <div class="neo-hero-card mb-4 p-4">
          <p class="m-0 text-[16px] font-extrabold text-ambis-ink">{{ appStore.user.name }}</p>
          <p class="mt-0.5 mb-0 text-[12px] text-ambis-muted-hero">
            {{ appStore.user.major }} • Semester {{ appStore.user.semester }}
          </p>
        </div>

        <div class="neo-card p-4">
          <p class="m-0 text-[14px] font-bold text-ambis-ink">Status Magic AI</p>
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
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { useAppStore } from '@/stores/useAppStore';

const appStore = useAppStore();
</script>
