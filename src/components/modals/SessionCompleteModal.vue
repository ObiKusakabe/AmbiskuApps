<template>
  <ion-modal
    :is-open="isOpen"
    :backdrop-dismiss="false"
    class="session-complete-modal"
    @didDismiss="emit('close')"
  >
    <div class="modal-card">
      <!-- Ikon penghargaan -->
      <div class="award-circle">
        <Award :size="32" :stroke-width="2.5" />
      </div>

      <!-- Judul dan deskripsi -->
      <h2 class="modal-title">Sesi Fokus Selesai!</h2>

      <p class="modal-description">
        Kamu berhasil fokus {{ durationMinutes }} menit penuh pada
        {{ materialName }}.
      </p>

      <!-- Reward -->
      <div class="reward-list">
        <div class="reward-pill coin-pill">
          <Coins :size="16" />
          <span>+10 Koin Ambis</span>
        </div>

        <div class="reward-pill streak-pill">
          <Flame :size="16" />
          <span>Streak {{ streakDays }} Hari</span>
        </div>
      </div>

      <!-- Evaluasi pemahaman -->
      <h3 class="rating-title">Seberapa paham materinya?</h3>

      <div class="rating-grid">
        <button
          v-for="option in ratingOptions"
          :key="option.value"
          type="button"
          class="rating-option"
          :class="{ 'rating-active': selectedRating === option.value }"
          @click="selectedRating = option.value"
        >
          <component
            :is="option.icon"
            :size="21"
            :stroke-width="2"
          />
          <span>{{ option.label }}</span>
        </button>
      </div>

      <!-- Tombol klaim -->
      <button
        type="button"
        class="neo-btn-lime claim-button"
        @click="emit('claim', selectedRating)"
      >
        Klaim +10 Koin &amp; Kembali
      </button>
    </div>
  </ion-modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonModal } from '@ionic/vue';

import {
  Award,
  Coins,
  Flame,
  CheckCircle2,
  CircleDot,
  RotateCw,
} from 'lucide-vue-next';

interface Props {
  isOpen: boolean;
  materialName: string;
  durationMinutes?: number;
  streakDays?: number;
}

withDefaults(defineProps<Props>(), {
  durationMinutes: 25,
  streakDays: 8,
});

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'claim', rating: string): void;
}>();

const selectedRating = ref('Paham Banget');

const ratingOptions = [
  {
    label: 'Paham Banget',
    value: 'Paham Banget',
    icon: CheckCircle2,
  },
  {
    label: 'Lumayan',
    value: 'Lumayan',
    icon: CircleDot,
  },
  {
    label: 'Perlu Review',
    value: 'Perlu Review',
    icon: RotateCw,
  },
];
</script>

<style scoped>
.session-complete-modal {
  --width: min(360px, calc(100% - 32px));
  --height: auto;
  --background: transparent;
  --box-shadow: none;
  --backdrop-opacity: 0.45;
}

.modal-card {
  width: 100%;
  padding: 20px;
  border: 1.5px solid var(--ambis-ink, #18181b);
  border-radius: 24px;
  background: var(--ambis-surface, #ffffff);
  color: var(--ambis-ink, #18181b);
  text-align: center;
}

.award-circle {
  width: 64px;
  height: 64px;
  margin: 0 auto 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid var(--ambis-ink, #18181b);
  border-radius: 50%;
  background: var(--ambis-hero-bg, #ffd600);
  box-shadow: 2px 2px 0 var(--ambis-ink, #18181b);
}

.modal-title {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 800;
}

.modal-description {
  margin: 0 auto 18px;
  color: var(--ambis-muted, #52525b);
  font-size: 12.5px;
  line-height: 1.5;
}

.reward-list {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.reward-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 12px;
  border: 1.5px solid var(--ambis-ink, #18181b);
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 800;
}

.coin-pill {
  background: var(--ambis-hero-bg, #ffd600);
}

.streak-pill {
  background: var(--course-4-surface, #fed7aa);
}

.rating-title {
  margin: 0 0 12px;
  font-size: 12.5px;
  font-weight: 800;
}

.rating-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 18px;
}

.rating-option {
  min-height: 66px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 3px;
  border: 1.5px solid var(--ambis-ink, #18181b);
  border-radius: 15px;
  background: var(--ambis-surface, #ffffff);
  color: var(--ambis-ink, #18181b);
  font-size: 10.5px;
  font-weight: 700;
  cursor: pointer;
}

.rating-active {
  background: var(--ambis-pill-lime, #bef264);
}

.claim-button {
  width: 100%;
  min-height: 48px;
  padding: 12px;
  font-size: 13.5px;
  font-weight: 800;
  cursor: pointer;
}
</style>
