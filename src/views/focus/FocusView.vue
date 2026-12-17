<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-events="true">
      <div class="ambis-scroll-body px-5 pt-4">
        <header class="mb-5 flex items-center justify-between">
          <h1 class="m-0 text-[22px] font-extrabold text-ambis-ink">Ruang Fokus</h1>
          <span class="neo-border rounded-pill bg-ambis-hero-soft px-3 py-1 text-[11.5px] font-bold text-ambis-ink">
            Strict Mode
          </span>
        </header>

        <div class="neo-card flex flex-col items-center p-6 text-center">
          <p class="m-0 text-[40px] font-extrabold tracking-tight text-ambis-ink">25:00</p>
          <p class="mt-1 mb-4 text-[12.5px] text-ambis-muted">F-05 Focus Room (Pomodoro + Ambient Sound)</p>
          <button type="button" class="neo-btn-lime px-8 py-2.5 text-[14px]">Mulai Fokus</button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
</script>
