<!-- Temporary contract stub matching PLAN_CIGRA.md Section 3.6. -->
<!-- TODO: Replace with the official ByokSetupModal.vue from dev-roby once merged into dev. -->
<template>
  <ion-modal
    :is-open="isOpen"
    class="ambis-byok-modal"
    :backdrop-dismiss="true"
    @didDismiss="handleDismiss"
  >
    <div
      class="flex h-full w-full items-center justify-center p-4"
      @click.self="emit('close')"
    >
      <section
        class="neo-border w-full max-w-[360px] rounded-[24px] bg-ambis-surface p-5"
        role="dialog"
        aria-modal="true"
        aria-label="Pengaturan API Key Gemini"
      >
        <div class="mb-4 flex items-center justify-between gap-3">
          <span
            class="neo-border inline-flex items-center gap-1.5 rounded-pill bg-ambis-hero-bg px-3 py-1 text-[10.5px] font-extrabold uppercase leading-none text-ambis-ink"
          >
            <KeyRound :size="12" :stroke-width="2.4" />
            <span>BYOK Google AI Studio</span>
          </span>
          <button
            type="button"
            aria-label="Tutup pengaturan BYOK"
            class="neo-border m-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-ambis-surface p-0 text-ambis-ink"
            @click="emit('close')"
          >
            <X :size="17" :stroke-width="2.2" />
          </button>
        </div>

        <p class="m-0 mb-3 text-[12.5px] leading-snug text-ambis-muted">
          Masukkan Gemini API Key pribadimu (disimpan lokal di perangkat). Modul ini stub sementara
          sambil menunggu implementasi resmi <strong>dev-roby</strong>.
        </p>

        <input
          v-model="apiKeyInput"
          type="password"
          placeholder="AIzaSy..."
          class="neo-border mb-4 w-full rounded-[14px] bg-ambis-canvas px-3.5 py-2.5 text-[13px] font-medium text-ambis-ink outline-none"
        />

        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            class="neo-border m-0 cursor-pointer rounded-pill bg-ambis-surface py-2.5 text-[13px] font-extrabold leading-none text-ambis-ink"
            @click="emit('close')"
          >
            Batal
          </button>
          <button
            type="button"
            class="neo-btn-lime m-0 cursor-pointer py-2.5 text-[13px] leading-none"
            @click="saveKey"
          >
            Simpan Key
          </button>
        </div>
      </section>
    </div>
  </ion-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { IonModal, toastController } from '@ionic/vue';
import { KeyRound, X } from 'lucide-vue-next';
import { useAppStore } from '@/stores/useAppStore';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const appStore = useAppStore();
const apiKeyInput = ref('');

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      apiKeyInput.value = appStore.userGeminiApiKey;
    }
  },
  { immediate: true },
);

function handleDismiss() {
  if (props.isOpen) {
    emit('close');
  }
}

async function saveKey() {
  await appStore.setUserGeminiApiKey(apiKeyInput.value);
  const toast = await toastController.create({
    message: apiKeyInput.value.trim()
      ? 'API Key tersimpan lokal.'
      : 'API Key lokal dibersihkan.',
    duration: 2000,
    position: 'bottom',
  });
  await toast.present();
  emit('close');
}
</script>

<style>
ion-modal.ambis-byok-modal {
  --width: 100%;
  --height: 100%;
  --background: transparent;
  --box-shadow: none;
  --backdrop-opacity: 0.45;
}
</style>
