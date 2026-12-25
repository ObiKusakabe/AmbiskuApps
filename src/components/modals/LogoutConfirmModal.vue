
<template>
  <ion-modal
    :is-open="isOpen"
    :backdrop-dismiss="false"
    class="logout-confirm-modal"
    @didDismiss="emit('close')"
  >
    <div class="logout-modal-card">
      <!-- ICON -->
      <div class="logout-icon">
        <LogOut :size="30" :stroke-width="2.5" />
      </div>

      <!-- TITLE -->
      <h2 class="logout-title">
        Keluar dari AmbisKu?
      </h2>

      <!-- DESCRIPTION -->
      <p class="logout-description">
        Tenang, file PDF di Laci Digital dan daftar tugas lokalmu
        tetap tersimpan aman di perangkat. Kamu bisa masuk kembali
        kapan saja.
      </p>

      <!-- ACTION BUTTONS -->
      <div class="logout-actions">
        <button
          type="button"
          class="cancel-button"
          @click="emit('close')"
        >
          Batal
        </button>

        <button
          type="button"
          class="confirm-button"
          @click="emit('confirm')"
        >
          Ya, Keluar
        </button>
      </div>
    </div>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal } from '@ionic/vue';
import { LogOut } from 'lucide-vue-next';

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'confirm'): void;
}>();
</script>

<style scoped>
.logout-confirm-modal {
  --width: calc(100% - 32px);
  --max-width: 356px;
  --height: auto;
  --background: transparent;
  --box-shadow: none;
  --backdrop-opacity: 0.45;
}

.logout-confirm-modal::part(backdrop) {
  background: rgba(0, 0, 0, 0.45);
}

.logout-modal-card {
  width: 100%;
  box-sizing: border-box;
  padding: 20px;
  border: 2px solid #18181b;
  border-radius: 24px;
  background: #ffffff;
  text-align: center;
  color: #18181b;
}

.logout-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #18181b;
  border-radius: 50%;
  background: #fca5a5;
  box-shadow: 0 4px 0 #18181b;
}

.logout-title {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.3;
}

.logout-description {
  margin: 0 0 22px;
  color: #52525b;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.6;
}

.logout-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.cancel-button,
.confirm-button {
  min-height: 44px;
  margin: 0;
  padding: 10px 8px;
  border: 2px solid #18181b;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
}

.cancel-button {
  background: #ffffff;
  color: #18181b;
}

.confirm-button {
  background: #fca5a5;
  color: #18181b;
  box-shadow: 0 3px 0 #18181b;
}

.cancel-button:active,
.confirm-button:active {
  transform: translateY(2px);
  box-shadow: none;
}
</style>
