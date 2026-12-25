<!-- Temporary contract stub matching PLAN_CIGRA.md Section 3.6. -->
<!-- TODO: Replace with the official MagicAiSheet.vue from dev-roby once merged into dev. -->
<template>
  <ion-modal
    :is-open="isOpen"
    class="ambis-sheet-modal"
    :breakpoints="[0, 0.72, 0.92]"
    :initial-breakpoint="0.72"
    @didDismiss="handleDismiss"
  >
    <div class="flex h-full flex-col bg-ambis-canvas px-5 pb-6 pt-4">
      <div class="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ambis-track" aria-hidden="true" />

      <div class="mb-4 flex items-center justify-between gap-3">
        <span
          class="neo-border inline-flex items-center gap-1.5 rounded-pill bg-ambis-cta-purple px-3 py-1 text-[11px] font-extrabold leading-none text-white"
        >
          <Sparkles :size="12" :stroke-width="2.4" />
          <span>Magic AI Sheet (Stub)</span>
        </span>
        <button
          type="button"
          aria-label="Tutup Magic AI Sheet"
          class="neo-border m-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-ambis-surface p-0 text-ambis-ink"
          @click="emit('close')"
        >
          <X :size="17" :stroke-width="2.2" />
        </button>
      </div>

      <div v-if="doc" class="neo-card mb-4 p-4">
        <p class="m-0 text-[14px] font-extrabold leading-tight text-ambis-ink">
          {{ doc.fileName }}
        </p>
        <p class="m-0 mt-1 text-[12px] font-medium text-ambis-muted">
          {{ doc.courseName }} • {{ doc.sizeLabel || `${doc.pageCount} Hal` }} • Auto-.md
        </p>
        <pre
          class="neo-border m-0 mt-3 max-h-[180px] overflow-auto whitespace-pre-wrap rounded-[12px] bg-ambis-canvas p-3 font-sans text-[12px] leading-relaxed text-ambis-ink"
        >{{ doc.markdown }}</pre>
      </div>

      <div class="neo-border mb-4 rounded-[16px] bg-ambis-hero-soft p-3.5 text-[12px] leading-snug text-ambis-muted-hero">
        Komponen ini adalah stub lokal sementara sambil menunggu modul AI resmi dari branch
        <strong>dev-roby</strong>.
      </div>

      <div class="mt-auto grid grid-cols-2 gap-3">
        <button
          type="button"
          class="neo-border m-0 cursor-pointer rounded-pill bg-ambis-surface py-3 text-[12.5px] font-extrabold leading-none text-ambis-ink"
          @click="handleOpenByok"
        >
          Atur API Key (BYOK)
        </button>
        <button
          type="button"
          class="neo-btn-lime m-0 cursor-pointer py-3 text-[12.5px] leading-none"
          @click="emit('close')"
        >
          Selesai
        </button>
      </div>
    </div>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal } from '@ionic/vue';
import { Sparkles, X } from 'lucide-vue-next';
import type { PdfDocument } from '@/types/ai';

const props = defineProps<{
  isOpen: boolean;
  doc: PdfDocument | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'open-byok'): void;
}>();

function handleDismiss() {
  if (props.isOpen) {
    emit('close');
  }
}

function handleOpenByok() {
  emit('open-byok');
}
</script>

<style>
ion-modal.ambis-sheet-modal {
  --border-radius: 24px 24px 0 0;
  --background: var(--ambis-canvas);
}
</style>
