<template>
  <ion-page>
  <ion-content :fullscreen="true">
      <div class="focus-page">

        <!-- HEADER -->
        <header class="focus-header">
          <h1>Ruang Fokus</h1>

          <button
            class="strict-badge"
            :class="{ active: strictMode }"
            @click="strictMode = !strictMode"
          >
            🛡 {{ strictMode ? 'Strict Mode Aktif' : 'Strict Mode' }}
          </button>
        </header>

        <!-- MATERI FOKUS -->
        <section class="material-card">
          <div class="material-info">
            <span>FOKUS SAAT INI</span>
            <strong>{{ currentMaterial }}</strong>
          </div>

          <button class="change-button" @click="changeMaterial">
            Ganti
          </button>
        </section>

        <!-- TIMER POMODORO -->
        <section class="timer-section">

          <div
            class="timer-ring"
            :class="{ running: isRunning }"
            :style="{
              '--progress': progress + '%'
            }"
          >
            <div class="timer-inner">
              <div class="timer-display">
                {{ formattedTime }}
              </div>

              <div class="session-number" v-if="!isFinished">
                Sesi {{ sessionNumber }} dari 3
              </div>

              <div v-if="isRunning" class="focus-status">
                Fokus Berjalan • +10 Koin
              </div>
            </div>
          </div>

          <!-- TOMBOL SIAP -->
          <div v-if="!isRunning && !isPaused && !isFinished">
            <button class="start-button" @click="startTimer">
              Mulai Fokus
            </button>
          </div>

          <!-- TOMBOL BERJALAN -->
          <div v-if="isRunning" class="timer-actions">
            <button class="pause-button" @click="pauseTimer">
              Jeda
            </button>

            <button class="finish-button" @click="finishSession">
              Selesai Sesi
            </button>
          </div>

          <!-- TOMBOL JEDA -->
          <div v-if="isPaused" class="timer-actions">
            <button class="pause-button" @click="startTimer">
              Lanjutkan
            </button>

            <button class="finish-button" @click="finishSession">
              Selesai Sesi
            </button>
          </div>

        </section>

        <!-- PILIHAN SUARA -->
        <section class="sound-section">
          <div class="sound-list">

            <button
              v-for="sound in sounds"
              :key="sound.name"
              class="sound-button"
              :class="{ selected: selectedSound === sound.name }"
              :disabled="sound.locked"
              @click="selectSound(sound)"
            >
              <span v-if="sound.locked">🔒 </span>
              {{ sound.name }}
            </button>

          </div>
        </section>

        <!-- CHECKLIST BELAJAR -->
        <section class="checklist-card">

          <div class="checklist-heading">
            <h3>Langkah Belajar Sesi Ini</h3>
            <span>({{ completedSteps }}/3)</span>
          </div>

              <label
              v-for="step in steps"
              :key="step.id"
              class="checklist-item"
            >
              <input
                type="checkbox"
                v-model="step.done"
              />

              <span :class="{ completed: step.done }">
                {{ step.title }}
              </span>
            </label>

          </section>

        </div>

        <SessionCompleteModal
          :is-open="showCompletion"
          :material-name="currentMaterial"
          :duration-minutes="25"
          :streak-days="appStore.user.streakDays"
          @claim="claimReward"
          @close="closeCompletion"
        />
      </ion-content>
    </ion-page>
</template>


<script setup lang="ts">
import { ref, computed, onUnmounted, onMounted } from 'vue';
import { IonPage, IonContent } from '@ionic/vue';

import { useAppStore } from '@/stores/useAppStore';
import { localStore } from '@/services/storage/localStore';
import SessionCompleteModal from '@/components/modals/SessionCompleteModal.vue';

const appStore = useAppStore();

// PENGATURAN TIMER
const INITIAL_TIME = 25 * 60;

const remainingTime = ref(INITIAL_TIME);

const isRunning = ref(false);
const isPaused = ref(false);
const isFinished = ref(false);

const strictMode = ref(true);

const showCompletion = ref(false);
const selectedRating = ref('');
const rewardClaimed = ref(false);

const selectedSound = ref('Hening');
const coins = computed(() => appStore.user.aiCoins);
const completedSessions = ref(0);

let timerInterval: ReturnType<typeof setInterval> | undefined;

// RIWAYAT SESI
interface FocusSession {
  date: string;
  materialName: string;
  durationMinutes: number;
  rating: string;
  sound: string;
}

const focusSessions = ref<FocusSession[]>([]);

// MEMUAT DATA TERSIMPAN
onMounted(async () => {
  await appStore.hydrate();

  focusSessions.value = await localStore.get<FocusSession[]>(
    'focusSessions',
    []
  );

  completedSessions.value = focusSessions.value.length;

  selectedSound.value = await localStore.get<string>(
    'focusPreferredSound',
    'Hening'
  );
});

// MATERI PEMBELAJARAN
const materials = [
  'Manajemen Pemasaran',
  'Sistem Informasi',
  'Riset Operasi',
  'Kewirausahaan'
];

const materialIndex = ref(0);

const currentMaterial = computed(() => {
  return materials[materialIndex.value];
});

function changeMaterial() {
  materialIndex.value =
    (materialIndex.value + 1) % materials.length;
}

// NOMOR SESI
const sessionNumber = computed(() => {
  return Math.min(completedSessions.value + 1, 3);
});

// FORMAT MENIT DAN DETIK
const formattedTime = computed(() => {
  const minutes = Math.floor(remainingTime.value / 60);
  const seconds = remainingTime.value % 60;

  return (
    String(minutes).padStart(2, '0') +
    ':' +
    String(seconds).padStart(2, '0')
  );
});

// PROGRESS LINGKARAN TIMER
const progress = computed(() => {
  return (
    ((INITIAL_TIME - remainingTime.value) / INITIAL_TIME) * 100
  );
});

// PILIHAN SUARA AMBIENT
const sounds = [
  { name: 'Hening', locked: false },
  { name: 'Hujan', locked: false },
  { name: 'Kafe', locked: false },
  { name: 'Lo-Fi', locked: true },
  { name: 'Perpus', locked: false }
];

async function selectSound(sound: { name: string; locked: boolean }) {
  if (sound.locked) return;

  selectedSound.value = sound.name;

  await localStore.set(
    'focusPreferredSound',
    selectedSound.value
  );
}

// CHECKLIST LOKAL
const steps = ref([
  {
    id: 1,
    title: 'Baca dan pahami materi pembelajaran',
    done: true
  },
  {
    id: 2,
    title: 'Catat poin-poin penting materi',
    done: false
  },
  {
    id: 3,
    title: 'Kerjakan latihan soal',
    done: false
  }
]);

const completedSteps = computed(() => {
  return steps.value.filter(step => step.done).length;
});

// PILIHAN PEMAHAMAN
const ratings = [
  { name: 'Paham Banget', icon: '✓' },
  { name: 'Lumayan', icon: '〜' },
  { name: 'Perlu Review', icon: '↻' }
];

// MULAI TIMER
function startTimer() {
  if (isRunning.value || isFinished.value) return;

  isRunning.value = true;
  isPaused.value = false;

  timerInterval = setInterval(() => {
    if (remainingTime.value > 0) {
      remainingTime.value--;
    }

    if (remainingTime.value <= 0) {
      finishSession();
    }
  }, 1000);
}

// JEDA TIMER
function pauseTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = undefined;
  }

  isRunning.value = false;
  isPaused.value = true;
}

// SELESAI SESI
function finishSession() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = undefined;
  }

  isRunning.value = false;
  isPaused.value = false;
  isFinished.value = true;

  showCompletion.value = true;
}

// KLAIM HADIAH DAN SIMPAN RIWAYAT
async function claimReward(rating: string) {
  if (rewardClaimed.value || !isFinished.value) return;

  // Mencegah hadiah diklaim lebih dari satu kali
  rewardClaimed.value = true;
  selectedRating.value = rating;

  const newSession: FocusSession = {
    date: new Date().toISOString(),
    materialName: currentMaterial.value,
    durationMinutes: 25,
    rating,
    sound: selectedSound.value
  };

  try {
    await appStore.addCoins(10);

    focusSessions.value.push(newSession);

    await localStore.set(
      'focusSessions',
      focusSessions.value
    );

    completedSessions.value = focusSessions.value.length;

    closeCompletion();
  } catch (error) {
    console.error('Gagal menyimpan hadiah sesi fokus:', error);
    rewardClaimed.value = false;
  }
}

// TUTUP MODAL
function closeCompletion() {
  showCompletion.value = false;
  resetTimer();
}

// RESET TIMER
function resetTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = undefined;
  }

  remainingTime.value = INITIAL_TIME;

  isRunning.value = false;
  isPaused.value = false;
  isFinished.value = false;

  selectedRating.value = '';
  rewardClaimed.value = false;

  steps.value.forEach((step, index) => {
    step.done = index === 0;
  });
}

// BERSIHKAN TIMER SAAT KELUAR HALAMAN
onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = undefined;
  }
});
</script>

<style scoped>
.focus-page {
  min-height: 100%;
  padding: 20px 20px 115px;
  background: #fafafa;
  color: #202020;
}

/* HEADER */
.focus-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 20px;
}

.focus-header h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 850;
  color: #202020;
}

.strict-badge {
  border: 1.5px solid #202020;
  border-radius: 25px;
  padding: 7px 12px;
  background: #fff8c9;
  color: #242424;
  font-size: 11px;
  font-weight: 750;
  white-space: nowrap;
}

.strict-badge.active {
  background: #ff861e;
}

/* MATERI */
.material-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 67px;
  padding: 13px 15px;
  border: 1.5px solid #202020;
  border-radius: 20px;
  background: #e2d7ff;
  margin-bottom: 22px;
}

.material-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.material-info span {
  font-size: 10px;
  font-weight: 700;
}

.material-info strong {
  font-size: 12px;
  font-weight: 800;
  line-height: 1.3;
}

.change-button {
  flex-shrink: 0;
  border: 1.5px solid #202020;
  border-radius: 25px;
  padding: 7px 15px;
  background: white;
  font-size: 11px;
  font-weight: 700;
}

/* TIMER */
.timer-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 0 18px;
}

.timer-ring {
  width: 198px;
  height: 198px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1.5px solid #202020;
  background: conic-gradient(
    from -90deg,
    #ff841b 0%,
    #ff841b var(--progress),
    #e2e2e2 var(--progress),
    #e2e2e2 100%
  );
  transition: background 0.5s linear;
}

.timer-ring.running {
  background: conic-gradient(
    from -90deg,
    #ffda00 0%,
    #ffda00 var(--progress),
    #e2e2e2 var(--progress),
    #e2e2e2 100%
  );
}

.timer-inner {
  width: 188px;
  height: 188px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #fafafa;
}

.timer-display {
  font-size: 43px;
  line-height: 1;
  font-weight: 850;
  letter-spacing: -2px;
  font-variant-numeric: tabular-nums;
}

.session-number {
  margin-top: 9px;
  color: #555;
  font-size: 12px;
}

.focus-status {
  margin-top: 8px;
  padding: 4px 10px;
  border: 1px solid #202020;
  border-radius: 20px;
  background: #fff8c9;
  font-size: 10px;
  font-weight: 750;
}

/* BUTTON TIMER */
.start-button {
  min-width: 210px;
  margin-top: 22px;
  padding: 13px 25px;
  border: 1.5px solid #202020;
  border-radius: 30px;
  background: #b5f15b;
  box-shadow: 0 3px 0 #202020;
  color: #202020;
  font-size: 14px;
  font-weight: 850;
}

.timer-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  width: 100%;
  margin-top: 22px;
}

.pause-button,
.finish-button {
  flex: 1;
  max-width: 150px;
  padding: 13px 12px;
  border: 1.5px solid #202020;
  border-radius: 30px;
  box-shadow: 0 3px 0 #202020;
  font-size: 13px;
  font-weight: 850;
}

.pause-button {
  background: #ffdc00;
}

.finish-button {
  background: #b5f15b;
}

/* SUARA */
.sound-section {
  margin: 1px -20px 19px;
  overflow: hidden;
}

.sound-list {
  display: flex;
  gap: 9px;
  overflow-x: auto;
  padding: 1px 20px 5px;
  scrollbar-width: none;
}

.sound-list::-webkit-scrollbar {
  display: none;
}

.sound-button {
  flex-shrink: 0;
  padding: 8px 15px;
  border: 1.3px solid #202020;
  border-radius: 25px;
  background: white;
  color: #202020;
  font-size: 11px;
  white-space: nowrap;
}

.sound-button.selected {
  background: #ffdc00;
  font-weight: 800;
}

.sound-button:disabled {
  opacity: 0.7;
}

/* CHECKLIST */
.checklist-card {
  padding: 16px;
  border: 1.5px solid #202020;
  border-radius: 20px;
  background: white;
}

.checklist-heading {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
}

.checklist-heading h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 800;
}

.checklist-heading span {
  font-size: 12px;
  font-weight: 700;
}

.checklist-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 31px;
  font-size: 11px;
  line-height: 1.4;
}

.checklist-item input {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
  margin: 0;
  accent-color: #a8ed50;
}

.completed {
  color: #929292;
  text-decoration: line-through;
}

/* MODAL SELESAI */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(0, 0, 0, 0.42);
}

.completion-modal {
  width: 100%;
  max-width: 370px;
  padding: 22px 18px;
  border: 1.5px solid #202020;
  border-radius: 22px;
  background: white;
  text-align: center;
}

.award-icon {
  width: 66px;
  height: 66px;
  display: grid;
  place-items: center;
  margin: 0 auto 12px;
  border: 1.5px solid #202020;
  border-radius: 50%;
  background: #ffdf00;
  font-size: 34px;
}

.completion-modal h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 850;
}

.completion-description {
  margin: 12px 0 15px;
  color: #777;
  font-size: 12px;
  line-height: 1.5;
}

.reward-list {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 19px;
}

.reward-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 11px;
  border: 1.2px solid #202020;
  border-radius: 25px;
  font-size: 11px;
}

.coin-reward {
  background: #ffdf00;
}

.streak-reward {
  background: #ffdab5;
}

.reward-item span {
  font-size: 14px;
}

.completion-modal h3 {
  margin: 0 0 11px;
  font-size: 12px;
  font-weight: 800;
}

.rating-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
}

.rating-button {
  min-height: 65px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 3px;
  border: 1.3px solid #202020;
  border-radius: 15px;
  background: white;
  color: #202020;
  font-size: 10px;
}

.rating-icon {
  width: 19px;
  height: 19px;
  display: grid;
  place-items: center;
  border: 1px solid #202020;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 800;
}

.rating-button.chosen {
  background: #b5f15b;
  font-weight: 800;
}

.claim-button {
  width: 100%;
  margin-top: 16px;
  padding: 14px 10px;
  border: 1.5px solid #202020;
  border-radius: 30px;
  background: #b5f15b;
  box-shadow: 0 2px 0 #202020;
  font-size: 13px;
  font-weight: 850;
}

/* LAYAR KECIL */
@media (max-width: 360px) {
  .focus-page {
    padding-right: 14px;
    padding-left: 14px;
  }

  .timer-ring {
    width: 185px;
    height: 185px;
  }

  .timer-inner {
    width: 175px;
    height: 175px;
  }

  .timer-display {
    font-size: 39px;
  }

  .reward-item {
    padding: 7px 8px;
    font-size: 10px;
  }
}
</style>
