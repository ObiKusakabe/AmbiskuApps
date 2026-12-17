<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-events="true">
      <div class="ambis-scroll-body px-5 pt-4">
        <header class="mb-5 flex items-center justify-between">
          <h1 class="m-0 text-[22px] font-extrabold text-ambis-ink">Laci Digital</h1>
          <button type="button" class="neo-btn-lime px-3.5 py-1.5 text-[12px]">+ Folder</button>
        </header>

        <div class="neo-card p-4">
          <p class="m-0 text-[14px] font-bold text-ambis-ink">F-03 Local Vault (Offline-First)</p>
          <p class="mt-1 mb-0 text-[12.5px] text-ambis-muted">
            Penyimpanan PDF per mata kuliah dan konversi Auto-.md siap dibangun di modul ini.
          </p>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
</script>
