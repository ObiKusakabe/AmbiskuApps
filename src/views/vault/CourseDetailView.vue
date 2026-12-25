<template>
  <ion-page>
    <ion-content :fullscreen="true" :scroll-events="true">
      <div class="min-h-full overflow-x-hidden bg-ambis-canvas px-5 pb-10 pt-2">
        <!-- Sticky Top Header -->
        <header class="sticky top-0 z-30 -mx-5 mb-4 flex items-center justify-between gap-3 bg-ambis-canvas px-5 py-3">
          <div class="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Kembali ke Laci Digital"
              class="neo-border neo-shadow m-0 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ambis-surface p-0 text-ambis-ink transition-transform active:translate-x-[1px] active:translate-y-[1px]"
              @click="goBack"
            >
              <ArrowLeft :size="18" :stroke-width="2.4" />
            </button>

            <h1 class="m-0 truncate text-[19px] font-extrabold leading-tight text-ambis-ink">
              {{ course ? course.name : 'Detail Folder' }}
            </h1>
          </div>

          <button
            v-if="course"
            type="button"
            class="neo-btn-lime m-0 shrink-0 cursor-pointer whitespace-nowrap px-3.5 py-2 text-[12px] leading-none"
            @click="triggerFilePicker"
          >
            + Materi
          </button>

          <input
            ref="fileInputRef"
            type="file"
            :accept="SUPPORTED_DOCUMENT_ACCEPT"
            class="hidden"
            @change="handleFileSelected"
          />
        </header>

        <!-- Course Not Found State -->
        <section v-if="!course" class="neo-card p-5 text-center">
          <p class="m-0 text-[15px] font-extrabold text-ambis-ink">
            Folder mata kuliah tidak ditemukan
          </p>
          <p class="m-0 mt-1.5 text-[12.5px] text-ambis-muted">
            Silakan kembali ke Laci Digital untuk memilih mata kuliah yang tersedia.
          </p>
          <button
            type="button"
            class="neo-btn-lime m-0 mt-4 cursor-pointer px-4 py-2 text-[12.5px] leading-none"
            @click="goBack"
          >
            Kembali ke Vault
          </button>
        </section>

        <template v-else>
          <!-- Hero Summary Card Matkul -->
          <section
            class="neo-border mb-5 rounded-[20px] p-4"
            :style="{ backgroundColor: course.surfaceVar }"
          >
            <div class="flex items-center gap-3.5">
              <span class="neo-badge-circle shrink-0">
                <CourseBadgeIcon :course-id="course.id" />
              </span>

              <div class="min-w-0 flex-1">
                <p class="m-0 text-[13.5px] font-extrabold leading-tight text-ambis-ink">
                  {{ courseDocs.length }} File • Auto-.md Siap
                </p>
                <p class="m-0 mt-1 text-[12px] font-semibold leading-none text-ambis-muted-hero">
                  Progres baca: {{ course.progress }}%
                </p>
              </div>
            </div>

            <div class="neo-border mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-ambis-surface">
              <div
                class="h-full rounded-full transition-all duration-300"
                :style="{
                  width: `${Math.max(0, Math.min(100, course.progress))}%`,
                  backgroundColor: course.accentVar,
                }"
              />
            </div>
          </section>

          <!-- Document List -->
          <section class="mb-5">
            <div class="mb-3 flex items-center justify-between">
              <h2 class="m-0 text-[15px] font-extrabold text-ambis-ink">
                Daftar Materi
              </h2>
              <span
                class="neo-border rounded-pill bg-ambis-hero-soft px-2.5 py-0.5 text-[10.5px] font-bold leading-none text-ambis-ink"
              >
                Auto-.md
              </span>
            </div>

            <div v-if="courseDocs.length === 0" class="neo-card p-5 text-center">
              <FileText :size="26" :stroke-width="1.8" class="mx-auto mb-2 text-ambis-muted" />
              <p class="m-0 text-[13.5px] font-bold text-ambis-ink">
                Belum ada file di folder ini
              </p>
              <p class="m-0 mt-1 text-[12px] text-ambis-muted">
                Ketuk <strong>+ Materi</strong> untuk mengunggah file PDF, DOCX, atau PPTX.
              </p>
            </div>

            <div v-else class="flex flex-col gap-3">
              <article
                v-for="doc in courseDocs"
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
                      {{ doc.sizeLabel || `${doc.pageCount} Hal` }} • Auto-.md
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

          <!-- Bottom Info Banner -->
          <div
            class="neo-border rounded-[16px] bg-ambis-hero-soft p-3.5 text-[12px] font-medium leading-snug text-ambis-muted-hero"
          >
            Semua PDF, DOCX &amp; PPTX otomatis terindeks jadi <strong>.md lokal</strong> agar hemat
            token AI &amp; bisa dibaca offline.
          </div>
        </template>
      </div>
    </ion-content>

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
import { useRoute, useRouter } from 'vue-router';
import { IonContent, IonPage, toastController } from '@ionic/vue';
import { ArrowLeft, FileText, Sparkles } from 'lucide-vue-next';
import type { PdfDocument } from '@/types/ai';
import { SUPPORTED_DOCUMENT_ACCEPT, detectDocumentFileType } from '@/services/ai/documentToMarkdown';
import { useAppStore } from '@/stores/useAppStore';
import { useAiStore } from '@/stores/useAiStore';
import CourseBadgeIcon from '@/components/common/CourseBadgeIcon.vue';
import MagicAiSheet from '@/components/modals/MagicAiSheet.vue';
import ByokSetupModal from '@/components/modals/ByokSetupModal.vue';

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();
const aiStore = useAiStore();

const fileInputRef = ref<HTMLInputElement | null>(null);
const isMagicAiOpen = ref(false);
const isByokOpen = ref(false);
const activeDoc = ref<PdfDocument | null>(null);

const courseId = computed(() => String(route.params.courseId ?? ''));

const course = computed(() =>
  appStore.courses.find((item) => item.id === courseId.value) ?? null,
);

const courseDocs = computed(() =>
  aiStore.documents.filter((doc) => doc.courseId === courseId.value),
);

onMounted(async () => {
  await Promise.all([appStore.hydrate(), aiStore.hydrate()]);
});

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

function goBack() {
  router.push('/tabs/vault');
}

function triggerFilePicker() {
  fileInputRef.value?.click();
}

async function handleFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file || !course.value) return;

  try {
    const saved = await aiStore.uploadDocumentFile(
      file,
      course.value.id,
      course.value.name,
    );
    const toast = await toastController.create({
      message: `${saved.fileName} berhasil disimpan ke ${course.value.name}.`,
      duration: 2200,
      position: 'bottom',
    });
    await toast.present();
  } catch (err) {
    const toast = await toastController.create({
      message: err instanceof Error ? err.message : 'Gagal mengunggah file materi.',
      duration: 2500,
      position: 'bottom',
    });
    await toast.present();
  }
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
