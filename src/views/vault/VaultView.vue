<template>
  <ion-page>
    <ion-content
      :fullscreen="true"
      :scroll-events="true"
      @ionScroll="onContentScroll"
    >
      <div class="ambis-scroll-body overflow-x-hidden px-5 pt-2">
        <!-- Hide-on-Scroll Header -->
        <header
          class="sticky top-0 z-30 -mx-5 mb-4 flex items-center justify-between bg-ambis-canvas px-5 py-3 transition-transform duration-200 ease-out"
          :class="isHeaderHidden ? '-translate-y-full' : 'translate-y-0'"
        >
          <h1 class="m-0 text-[22px] font-extrabold leading-tight text-ambis-ink">
            Laci Digital
          </h1>

          <button
            type="button"
            class="neo-btn-lime m-0 cursor-pointer whitespace-nowrap px-3.5 py-1.5 text-[12px] leading-none"
            @click="handleAddFolder"
          >
            + Folder
          </button>
        </header>

        <!-- Search Pill -->
        <div
          class="neo-border mb-5 flex items-center gap-2 rounded-pill bg-ambis-surface px-3.5 py-2.5"
        >
          <Search :size="17" :stroke-width="2.2" class="shrink-0 text-ambis-muted" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari PDF, DOCX, PPTX, atau mata kuliah..."
            class="m-0 w-full min-w-0 border-0 bg-transparent p-0 text-[13px] font-medium text-ambis-ink placeholder:text-ambis-muted focus:outline-none"
          />
          <button
            v-if="searchQuery"
            type="button"
            aria-label="Hapus pencarian"
            class="m-0 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-ambis-track/70 p-0 text-ambis-ink"
            @click="searchQuery = ''"
          >
            <X :size="13" :stroke-width="2.4" />
          </button>
        </div>

        <!-- Grid 2x2 Folder Mata Kuliah -->
        <section class="mb-6 grid grid-cols-2 gap-3.5" aria-label="Folder Mata Kuliah">
          <button
            v-for="course in appStore.courses"
            :key="course.id"
            type="button"
            class="neo-border m-0 flex min-w-0 cursor-pointer flex-col justify-between rounded-[20px] p-3.5 text-left transition-transform active:scale-[0.98]"
            :style="{ backgroundColor: course.surfaceVar }"
            @click="openCourseDetail(course.id)"
          >
            <span class="neo-badge-circle mb-3.5">
              <CourseBadgeIcon :course-id="course.id" />
            </span>

            <div class="w-full min-w-0">
              <p class="m-0 text-[13.5px] font-extrabold leading-tight text-ambis-ink">
                {{ course.name }}
              </p>
              <p class="m-0 mt-1.5 text-[11.5px] font-medium leading-none text-ambis-muted-hero">
                {{ getCourseDocCount(course.id) }} File Materi
              </p>
              <div class="neo-border mt-2.5 h-2 w-full overflow-hidden rounded-full bg-ambis-surface">
                <div
                  class="h-full rounded-full transition-all duration-300"
                  :style="{
                    width: `${Math.max(0, Math.min(100, course.progress))}%`,
                    backgroundColor: course.accentVar,
                  }"
                />
              </div>
            </div>
          </button>
        </section>

        <!-- Materi Terbaru -->
        <section class="mb-6">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="m-0 text-[15px] font-extrabold text-ambis-ink">
              Materi Terbaru
            </h2>
            <span
              class="neo-border rounded-pill bg-ambis-hero-soft px-2.5 py-0.5 text-[10.5px] font-bold leading-none text-ambis-ink"
            >
              Auto-.md
            </span>
          </div>

          <div v-if="filteredDocuments.length === 0" class="neo-card p-5 text-center">
            <FileText :size="24" :stroke-width="1.8" class="mx-auto mb-2 text-ambis-muted" />
            <p class="m-0 text-[13px] font-bold text-ambis-ink">
              Materi tidak ditemukan
            </p>
            <p class="m-0 mt-1 text-[11.5px] text-ambis-muted">
              Coba kata kunci lain atau unggah dokumen baru di bawah.
            </p>
          </div>

          <div v-else class="flex flex-col gap-3">
            <article
              v-for="doc in filteredDocuments"
              :key="doc.id"
              class="neo-card flex items-center justify-between gap-3 p-3.5"
            >
              <div class="flex min-w-0 flex-1 items-center gap-3">
                <span
                  class="neo-border flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] text-[10px] font-extrabold uppercase leading-none text-ambis-ink"
                  :style="{ backgroundColor: getFileBadgeBg(doc) }"
                >
                  {{ getFileBadgeLabel(doc) }}
                </span>

                <div class="min-w-0 flex-1">
                  <p class="m-0 truncate text-[13px] font-extrabold leading-tight text-ambis-ink">
                    {{ doc.fileName }}
                  </p>
                  <p class="m-0 mt-1 truncate text-[11.5px] font-medium leading-none text-ambis-muted">
                    {{ doc.courseName }} • {{ doc.sizeLabel || `${doc.pageCount} Hal` }}
                  </p>
                </div>
              </div>

              <button
                type="button"
                class="neo-btn-purple m-0 inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap px-3 py-2 text-[11.5px] leading-none"
                @click="openMagicAi(doc)"
              >
                <Sparkles :size="12" :stroke-width="2.4" />
                <span>+ AI</span>
              </button>
            </article>
          </div>
        </section>

        <!-- Upload Materi & Panel Uji Smart Classifier -->
        <section class="neo-card p-4">
          <div class="mb-3 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <h2 class="m-0 text-[14px] font-extrabold leading-tight text-ambis-ink">
                Smart Classifier
              </h2>
              <p class="m-0 mt-0.5 text-[11.5px] font-medium text-ambis-muted">
                Uji filter EdLink vs Download &amp; unggah materi
              </p>
            </div>

            <button
              type="button"
              class="neo-btn-lime m-0 inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 py-2 text-[11.5px] leading-none"
              @click="triggerFilePicker"
            >
              <Upload :size="13" :stroke-width="2.4" />
              <span>Upload Materi</span>
            </button>

            <input
              ref="fileInputRef"
              type="file"
              :accept="SUPPORTED_DOCUMENT_ACCEPT"
              class="hidden"
              @change="handleFileSelected"
            />
          </div>

          <!-- Source Folder Toggle -->
          <div class="mb-2.5 grid grid-cols-3 gap-2">
            <button
              v-for="src in sourceOptions"
              :key="src.value"
              type="button"
              class="neo-border m-0 cursor-pointer rounded-pill px-2 py-1.5 text-[11px] font-bold leading-none text-ambis-ink transition-colors"
              :class="testSource === src.value ? 'bg-ambis-hero-bg' : 'bg-ambis-surface'"
              @click="testSource = src.value"
            >
              {{ src.label }}
            </button>
          </div>

          <!-- Test Filename Input -->
          <div class="mb-2.5 flex items-center gap-2">
            <input
              v-model="testFileName"
              type="text"
              placeholder="Contoh: Modul_Pemasaran_Bab6.pdf"
              class="neo-border min-w-0 flex-1 rounded-[12px] bg-ambis-canvas px-3 py-2 text-[12px] font-medium text-ambis-ink placeholder:text-ambis-muted focus:outline-none"
            />
            <button
              type="button"
              :disabled="isClassifying"
              class="neo-border m-0 shrink-0 cursor-pointer whitespace-nowrap rounded-pill bg-ambis-surface px-3 py-2 text-[11.5px] font-extrabold leading-none text-ambis-ink transition-transform active:translate-y-[1px] disabled:opacity-60"
              @click="runClassifierTest"
            >
              {{ isClassifying ? 'Menguji...' : 'Uji' }}
            </button>
          </div>

          <!-- Quick Sample Chips -->
          <div class="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              v-for="sample in sampleTestFiles"
              :key="sample"
              type="button"
              class="neo-border m-0 shrink-0 cursor-pointer rounded-pill bg-ambis-canvas px-2.5 py-1 text-[10.5px] font-semibold leading-none text-ambis-muted-hero"
              @click="applySample(sample)"
            >
              {{ sample }}
            </button>
          </div>

          <!-- Classification Result -->
          <div
            v-if="lastResult"
            class="neo-border rounded-[14px] p-3"
            :class="lastResult.shouldIntercept ? 'bg-ambis-hero-soft' : 'bg-ambis-canvas'"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-[12px] font-extrabold text-ambis-ink">
                {{ lastResult.shouldIntercept ? 'Terdeteksi Akademik' : 'Diabaikan (Non-Akademik)' }}
              </span>
              <span
                class="neo-border rounded-pill bg-ambis-surface px-2 py-0.5 text-[10px] font-bold uppercase leading-none text-ambis-ink"
              >
                {{ lastResult.layer }} • {{ Math.round(lastResult.confidence * 100) }}%
              </span>
            </div>

            <p class="m-0 mt-1.5 text-[11.5px] font-medium leading-snug text-ambis-muted-hero">
              {{ lastResult.reason }}
            </p>

            <p
              v-if="lastResult.suggestedCourseName"
              class="m-0 mt-1 text-[11.5px] font-bold text-ambis-ink"
            >
              Folder saran: {{ lastResult.suggestedCourseName }}
            </p>

            <button
              v-if="lastResult.shouldIntercept"
              type="button"
              class="neo-btn-lime m-0 mt-3 w-full cursor-pointer py-2.5 text-[12px] leading-none"
              @click="openSimulatedAutoCapture"
            >
              Buka Popup M-01
            </button>
          </div>
        </section>
      </div>
    </ion-content>

    <AutoCaptureModal
      :is-open="isAutoCaptureOpen"
      :candidate="autoCaptureCandidate"
      @close="isAutoCaptureOpen = false"
      @saved="handleAutoCaptureSaved"
    />

    <MagicAiSheet
      :is-open="isMagicAiOpen"
      :doc="activeDoc"
      @close="isMagicAiOpen = false"
      @open-byok="handleOpenByok"
    />

    <ByokSetupModal
      :is-open="isByokOpen"
      @close="isByokOpen = false"
    />
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonContent,
  IonPage,
  actionSheetController,
  toastController,
  type ScrollCustomEvent,
} from '@ionic/vue';
import { FileText, Search, Sparkles, Upload, X } from 'lucide-vue-next';
import type { FileClassificationResult, FileSourceFolder, PdfDocument } from '@/types/ai';
import {
  SUPPORTED_DOCUMENT_ACCEPT,
  detectDocumentFileType,
  formatFileSize,
} from '@/services/ai/documentToMarkdown';
import { useAppStore } from '@/stores/useAppStore';
import { useAiStore } from '@/stores/useAiStore';
import CourseBadgeIcon from '@/components/common/CourseBadgeIcon.vue';
import AutoCaptureModal, {
  type AutoCaptureCandidate,
} from '@/components/modals/AutoCaptureModal.vue';
import MagicAiSheet from '@/components/modals/MagicAiSheet.vue';
import ByokSetupModal from '@/components/modals/ByokSetupModal.vue';

const router = useRouter();
const appStore = useAppStore();
const aiStore = useAiStore();

const isHeaderHidden = ref(false);
const lastScrollTop = ref(0);
const searchQuery = ref('');

const fileInputRef = ref<HTMLInputElement | null>(null);
const isAutoCaptureOpen = ref(false);
const autoCaptureCandidate = ref<AutoCaptureCandidate | null>(null);

const isMagicAiOpen = ref(false);
const isByokOpen = ref(false);
const activeDoc = ref<PdfDocument | null>(null);

// Smart Classifier Tester State
const testSource = ref<FileSourceFolder>('edlink');
const testFileName = ref('Modul_Pemasaran_Bab6.pdf');
const isClassifying = ref(false);
const lastResult = ref<FileClassificationResult | null>(null);

const sourceOptions: Array<{ value: FileSourceFolder; label: string }> = [
  { value: 'edlink', label: 'EdLink' },
  { value: 'download', label: 'Download' },
  { value: 'whatsapp', label: 'WhatsApp' },
];

const sampleTestFiles = [
  'Modul_Pemasaran_Bab6.pdf',
  'Struk_Belanja_Tokopedia.pdf',
  'Riset_Operasi_Simplex.pptx',
  'Tugas_BMC_Kelompok.docx',
];

const filteredDocuments = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return aiStore.documents;
  return aiStore.documents.filter((doc) => {
    const typeLabel = (doc.fileType ?? detectDocumentFileType(doc.fileName) ?? '').toLowerCase();
    return (
      doc.fileName.toLowerCase().includes(query) ||
      doc.title.toLowerCase().includes(query) ||
      doc.courseName.toLowerCase().includes(query) ||
      typeLabel.includes(query)
    );
  });
});

onMounted(async () => {
  await Promise.all([appStore.hydrate(), aiStore.hydrate()]);
});

function getCourseDocCount(courseId: string): number {
  return aiStore.documents.filter((doc) => doc.courseId === courseId).length;
}

function getFileBadgeLabel(doc: PdfDocument): string {
  const fileType = doc.fileType ?? detectDocumentFileType(doc.fileName) ?? 'pdf';
  return fileType.toUpperCase();
}

function getFileBadgeBg(doc: PdfDocument): string {
  const fileType = doc.fileType ?? detectDocumentFileType(doc.fileName) ?? 'pdf';
  if (fileType === 'docx') return 'var(--course-2-surface)';
  if (fileType === 'pptx') return 'var(--course-4-surface)';
  return 'var(--course-1-surface)';
}

function onContentScroll(event: ScrollCustomEvent) {
  const scrollTop = event.detail.scrollTop;
  if (scrollTop <= 16) {
    isHeaderHidden.value = false;
  } else if (scrollTop > lastScrollTop.value + 6) {
    isHeaderHidden.value = true;
  } else if (scrollTop < lastScrollTop.value - 6) {
    isHeaderHidden.value = false;
  }
  lastScrollTop.value = scrollTop;
}

function openCourseDetail(courseId: string) {
  router.push(`/vault/${courseId}`);
}

async function showToast(message: string) {
  const toast = await toastController.create({
    message,
    duration: 2200,
    position: 'bottom',
  });
  await toast.present();
}

async function handleAddFolder() {
  const sheet = await actionSheetController.create({
    header: 'Kelola Laci Digital',
    buttons: [
      {
        text: 'Upload Materi (PDF / DOCX / PPTX)',
        handler: () => {
          triggerFilePicker();
        },
      },
      {
        text: 'Tambah Folder Matkul Baru',
        handler: () => {
          showToast('Fitur folder kustom segera hadir. Gunakan 4 folder aktif sementara.');
        },
      },
      {
        text: 'Batal',
        role: 'cancel',
      },
    ],
  });
  await sheet.present();
}

function triggerFilePicker() {
  fileInputRef.value?.click();
}

async function handleFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;

  const fileType = detectDocumentFileType(file.name);
  if (!fileType) {
    await showToast('Format belum didukung. Gunakan PDF, DOCX, atau PPTX.');
    return;
  }

  try {
    const classification = await aiStore.classifyFileCandidate(file.name, 'manual');
    autoCaptureCandidate.value = {
      file,
      fileName: file.name,
      sourceFolder: 'manual',
      sizeLabel: formatFileSize(file.size),
      classification: {
        ...classification,
        fileType,
        shouldIntercept: true,
        suggestedCourseId: classification.suggestedCourseId ?? appStore.courses[0]?.id ?? null,
        suggestedCourseName:
          classification.suggestedCourseName ?? appStore.courses[0]?.name ?? null,
      },
    };
    isAutoCaptureOpen.value = true;
  } catch (err) {
    await showToast(err instanceof Error ? err.message : 'Gagal membaca file.');
  }
}

function applySample(sample: string) {
  testFileName.value = sample;
  runClassifierTest();
}

async function runClassifierTest() {
  const name = testFileName.value.trim();
  if (!name) {
    await showToast('Masukkan nama file untuk diuji.');
    return;
  }

  isClassifying.value = true;
  try {
    lastResult.value = await aiStore.classifyFileCandidate(name, testSource.value);
  } finally {
    isClassifying.value = false;
  }
}

function openSimulatedAutoCapture() {
  if (!lastResult.value) return;
  autoCaptureCandidate.value = {
    file: null,
    fileName: lastResult.value.fileName,
    sourceFolder: lastResult.value.sourceFolder,
    sizeLabel: '1.6 MB',
    classification: lastResult.value,
  };
  isAutoCaptureOpen.value = true;
}

async function handleAutoCaptureSaved(docId: string) {
  const isSimulated = docId.startsWith('simulated-');
  await showToast(
    isSimulated
      ? 'Simulasi selesai: file akan otomatis tersimpan ke folder terpilih.'
      : 'Materi berhasil disimpan ke Laci Digital!',
  );
}

function openMagicAi(doc: PdfDocument) {
  activeDoc.value = doc;
  isMagicAiOpen.value = true;
}

function handleOpenByok() {
  isMagicAiOpen.value = false;
  isByokOpen.value = true;
}
</script>
