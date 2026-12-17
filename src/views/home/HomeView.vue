<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-events="true">
      <div class="ambis-scroll-body px-5 pt-4">
        <header class="mb-5 flex items-center justify-between">
          <div>
            <h1 class="m-0 text-[22px] font-extrabold leading-tight text-ambis-ink">Halo,</h1>
            <p class="m-0 text-[13px] font-medium text-ambis-muted">{{ appStore.user.shortName }}</p>
          </div>
          <div class="neo-border neo-shadow flex h-[38px] w-[38px] items-center justify-center rounded-full bg-ambis-hero-bg text-[13px] font-extrabold text-ambis-ink">
            {{ appStore.user.initials }}
          </div>
        </header>

        <section class="neo-hero-card mb-6 p-[18px]">
          <p class="m-0 text-[17px] font-extrabold text-ambis-ink">Progres Belajar</p>
          <p class="mt-1 text-[12.5px] leading-snug text-ambis-muted-hero">
            App Shell AmbisKu siap. Modul F-02 Beranda akan dilengkapi pada batch implementasi berikutnya.
          </p>
          <div class="mt-3 inline-flex items-center gap-2 rounded-pill border-[1.5px] border-ambis-ink bg-white px-3 py-1 text-[12px] font-bold text-ambis-ink">
            <span>Streak {{ appStore.user.streakDays }} Hari</span>
            <span>•</span>
            <span>{{ appStore.user.aiCoins }} Koin AI</span>
          </div>
        </section>

        <section>
          <div class="mb-3 flex items-center justify-between">
            <h2 class="m-0 text-[15px] font-bold text-ambis-ink">Semua Mata Kuliah</h2>
            <span class="text-[11.5px] font-semibold text-ambis-muted">4 Matkul</span>
          </div>
          <div class="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 py-1">
            <article
              v-for="course in appStore.courses"
              :key="course.id"
              class="neo-border flex h-[136px] w-[134px] shrink-0 flex-col justify-between rounded-card p-4"
              :style="{ backgroundColor: course.surfaceVar }"
            >
              <span class="neo-badge-circle text-[13px] font-extrabold text-ambis-ink">
                {{ course.progress }}%
              </span>
              <div>
                <p class="m-0 text-[13px] font-bold leading-tight text-ambis-ink">{{ course.name }}</p>
                <p class="mt-1 m-0 text-[11px] font-medium text-ambis-muted-hero">{{ course.pdfCount }} File PDF</p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { useAppStore } from '@/stores/useAppStore';

const appStore = useAppStore();
</script>
