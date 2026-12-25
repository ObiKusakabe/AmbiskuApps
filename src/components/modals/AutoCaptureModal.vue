<template>
  <ion-modal
    :is-open="isOpen"
    class="ambis-auto-capture-modal"
    :backdrop-dismiss="true"
    @didDismiss="handleDismiss"
  >
    <div
      class="flex h-full w-full items-center justify-center p-4"
      @click.self="emit('close')"
    >
      <section
        v-if="candidate"
        class="neo-border w-full max-w-[360px] rounded-[24px] bg-ambis-surface p-5"
        role="dialog"
        aria-modal="true"
        aria-label="Auto-Capture Terdeteksi"
      >
        <!-- Top Pill + Close Button -->
        <div class="mb-4 flex items-center justify-between gap-3">
          <span
            class="neo-border inline-flex items-center gap-1.5 rounded-pill bg-ambis-hero-bg px-3 py-1 text-[10.5px] font-extrabold uppercase leading-none tracking-wide text-ambis-ink"
          >
            <Sparkles :size="12" :stroke-width="2.4" />
            <span>AUTO-CAPTURE TERDETEKSI</span>
          </span>

          <button
            type="button"
            aria-label="Tutup popup auto-capture"
            class="neo-border m-0 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ambis-surface p-0 text-ambis-ink transition-transform active:scale-95"
            @click="emit('close')"
          >
            <X :size="17" :stroke-width="2.2" />
          </button>
        </div>

        <!-- Detected File Card -->
        <div class="neo-border mb-4 flex items-center gap-3 rounded-[16px] bg-ambis-canvas p-3">
          <span
            class="neo-border flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold uppercase leading-none text-ambis-ink"
            :style="{ backgroundColor: formatMeta.bg }"
          >
            {{ formatMeta.label }}
          </span>

          <div class="min-w-0 flex-1">
            <p class="m-0 truncate text-[13px] font-extrabold leading-tight text-ambis-ink">
              {{ candidate.fileName }}
            </p>
            <p class="m-0 mt-1 truncate text-[11.5px] font-medium leading-none text-ambis-muted">
              {{ sourceLabel }} • {{ candidate.sizeLabel }}
            </p>
          </div>
        </div>

        <!-- Reason Hint -->
        <p
          v-if="candidate.classification.reason"
          class="neo-border m-0 mb-4 rounded-[12px] bg-ambis-hero-soft px-3 py-2 text-[11.5px] font-medium leading-snug text-ambis-muted-hero"
        >
          {{ candidate.classification.reason }}
        </p>

        <!-- Course Folder Selection -->
        <p class="m-0 mb-2.5 text-[12.5px] font-extrabold text-ambis-ink">
          Simpan otomatis ke folder:
        </p>

        <div class="mb-5 flex flex-wrap gap-2">
          <button
            v-for="course in appStore.courses"
            :key="course.id"
            type="button"
            class="neo-border m-0 cursor-pointer rounded-pill px-3 py-1.5 text-[12px] font-bold leading-none text-ambis-ink transition-colors"
            :class="selectedCourseId === course.id ? 'bg-ambis-hero-bg' : 'bg-ambis-surface'"
            @click="selectedCourseId = course.id"
          >
            {{ course.name }}
          </button>
        </div>

        <!-- Error feedback -->
        <p
          v-if="errorMessage"
          class="neo-border m-0 mb-3 rounded-[12px] bg-ambis-danger px-3 py-2 text-[11.5px] font-semibold text-ambis-ink"
        >
          {{ errorMessage }}
        </p>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            :disabled="isSaving"
            class="neo-border m-0 cursor-pointer rounded-pill bg-ambis-surface py-3 text-[13px] font-extrabold leading-none text-ambis-ink transition-transform active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-60"
            @click="emit('close')"
          >
            Nanti Saja
          </button>

          <button
            type="button"
            :disabled="isSaving"
            class="neo-btn-lime m-0 cursor-pointer py-3 text-[13px] leading-none disabled:cursor-not-allowed disabled:opacity-60"
            @click="handleSave"
          >
            {{ isSaving ? 'Menyimpan...' : 'Simpan ke Vault' }}
          </button>
        </div>
      </section>
    </div>
  </ion-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { IonModal } from '@ionic/vue';
import { Sparkles, X } from 'lucide-vue-next';
import type { FileClassificationResult, FileSourceFolder } from '@/types/ai';
import { useAppStore } from '@/stores/useAppStore';
import { useAiStore } from '@/stores/useAiStore';

export interface AutoCaptureCandidate {
  file: File | null;
  fileName: string;
  sourceFolder: FileSourceFolder;
  sizeLabel: string;
  classification: FileClassificationResult;
}

const props = defineProps<{
  isOpen: boolean;
  candidate: AutoCaptureCandidate | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'saved', docId: string): void;
}>();

const appStore = useAppStore();
const aiStore = useAiStore();

const selectedCourseId = ref<string>('');
const isSaving = ref(false);
const errorMessage = ref('');

function syncDefaultCourse() {
  const suggestedId = props.candidate?.classification.suggestedCourseId;
  if (suggestedId && appStore.courses.some((course) => course.id === suggestedId)) {
    selectedCourseId.value = suggestedId;
    return;
  }
  selectedCourseId.value = appStore.courses[0]?.id ?? '';
}

watch(
  () => [props.isOpen, props.candidate] as const,
  ([open]) => {
    if (open) {
      errorMessage.value = '';
      isSaving.value = false;
      syncDefaultCourse();
    }
  },
  { immediate: true },
);

const formatMeta = computed(() => {
  const fileType = props.candidate?.classification.fileType;
  if (fileType === 'docx') {
    return { label: 'DOCX', bg: 'var(--course-2-surface)' };
  }
  if (fileType === 'pptx') {
    return { label: 'PPTX', bg: 'var(--course-4-surface)' };
  }
  return { label: 'PDF', bg: 'var(--course-1-surface)' };
});

const sourceLabel = computed(() => {
  const folder = props.candidate?.sourceFolder;
  if (folder === 'edlink') return 'SEVIMA EdLink';
  if (folder === 'download') return 'Unduhan Download';
  if (folder === 'whatsapp') return 'Unduhan WhatsApp';
  return 'Pilihan Manual';
});

function handleDismiss() {
  if (props.isOpen) {
    emit('close');
  }
}

async function handleSave() {
  if (!props.candidate || isSaving.value) return;

  const targetCourse =
    appStore.courses.find((course) => course.id === selectedCourseId.value) ??
    appStore.courses[0];

  if (!targetCourse) {
    errorMessage.value = 'Folder mata kuliah belum tersedia.';
    return;
  }

  isSaving.value = true;
  errorMessage.value = '';

  try {
    if (props.candidate.file) {
      const savedDoc = await aiStore.uploadDocumentFile(
        props.candidate.file,
        targetCourse.id,
        targetCourse.name,
      );
      emit('saved', savedDoc.id);
    } else {
      emit('saved', `simulated-${Date.now()}`);
    }
    emit('close');
  } catch (err) {
    errorMessage.value =
      err instanceof Error ? err.message : 'Gagal menyimpan file ke Vault.';
  } finally {
    isSaving.value = false;
  }
}
</script>

<style>
ion-modal.ambis-auto-capture-modal {
  --width: 100%;
  --height: 100%;
  --background: transparent;
  --box-shadow: none;
  --backdrop-opacity: 0.45;
}
</style>
