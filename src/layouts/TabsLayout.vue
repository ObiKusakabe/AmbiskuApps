<template>
  <ion-page>
    <div class="relative mx-auto flex h-full w-full max-w-[430px] flex-col bg-ambis-canvas">
      <ion-router-outlet />
      <BottomTabBar />
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { IonPage, IonRouterOutlet } from '@ionic/vue';
import BottomTabBar from '@/components/layout/BottomTabBar.vue';
import { useAppStore } from '@/stores/useAppStore';

const appStore = useAppStore();

onMounted(() => {
  appStore.hydrate();
});
</script>
