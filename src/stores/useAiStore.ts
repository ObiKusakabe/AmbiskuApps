// Temporary contract stub matching PLAN_CIGRA.md Section 3.6.
// TODO: Replace with the official module from dev-roby once merged into dev.

import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { FileClassificationResult, FileSourceFolder, PdfDocument } from '@/types/ai';
import { extractDocumentToMarkdown } from '@/services/ai/documentToMarkdown';
import { classifyIncomingFile } from '@/services/ai/fileClassifier';
import { localStore } from '@/services/storage/localStore';
import { useAppStore } from '@/stores/useAppStore';

const STORAGE_KEY = 'vaultDocuments';

const SAMPLE_DOCUMENTS: PdfDocument[] = [
  {
    id: 'doc-sample-1',
    title: 'Pertemuan 04 Segmentasi',
    fileName: 'Pertemuan_04_Segmentasi.pdf',
    fileType: 'pdf',
    sizeLabel: '2.4 MB',
    courseId: 'course-1',
    courseName: 'Manajemen Pemasaran',
    pageCount: 18,
    hash: 'sample01',
    markdown:
      '# Segmentasi, Targeting, dan Positioning (STP)\n\nRingkasan materi pertemuan 04 Manajemen Pemasaran.',
    createdAt: '2026-12-20T08:00:00.000Z',
    isSample: true,
  },
  {
    id: 'doc-sample-2',
    title: 'Modul SIM Bab 5 ERP',
    fileName: 'Modul_SIM_Bab5_ERP.pdf',
    fileType: 'pdf',
    sizeLabel: '1.8 MB',
    courseId: 'course-2',
    courseName: 'Sistem Informasi',
    pageCount: 14,
    hash: 'sample02',
    markdown:
      '# Enterprise Resource Planning (ERP)\n\nIntegrasi modul keuangan, SDM, dan rantai pasok pada perusahaan.',
    createdAt: '2026-12-21T10:30:00.000Z',
    isSample: true,
  },
  {
    id: 'doc-sample-3',
    title: 'Slide Metode Simplex',
    fileName: 'Riset_Operasi_Simplex.pptx',
    fileType: 'pptx',
    sizeLabel: '3.1 MB',
    courseId: 'course-3',
    courseName: 'Riset Operasi',
    pageCount: 22,
    hash: 'sample03',
    markdown:
      '# Metode Simplex\n\nLangkah-langkah penyelesaian program linear dengan tabel iterasi simplex.',
    createdAt: '2026-12-22T13:15:00.000Z',
    isSample: true,
  },
  {
    id: 'doc-sample-4',
    title: 'Template Business Model Canvas',
    fileName: 'Tugas_BMC_Kewirausahaan.docx',
    fileType: 'docx',
    sizeLabel: '640 KB',
    courseId: 'course-4',
    courseName: 'Kewirausahaan',
    pageCount: 6,
    hash: 'sample04',
    markdown:
      '# Business Model Canvas\n\nSembilan blok penyusun model bisnis untuk tugas kelompok.',
    createdAt: '2026-12-23T09:45:00.000Z',
    isSample: true,
  },
];

export const useAiStore = defineStore('ai', () => {
  const documents = ref<PdfDocument[]>([]);
  const hydrated = ref(false);
  const generationError = ref<{ message: string; status?: string } | null>(null);

  async function hydrate() {
    if (hydrated.value) return;
    const saved = await localStore.get<PdfDocument[]>(STORAGE_KEY, []);
    documents.value = saved.length > 0 ? saved : [...SAMPLE_DOCUMENTS];
    hydrated.value = true;
  }

  async function uploadDocumentFile(
    file: File,
    courseId?: string,
    courseName?: string,
  ): Promise<PdfDocument> {
    generationError.value = null;
    await hydrate();

    const appStore = useAppStore();
    const targetCourse =
      appStore.courses.find((c) => c.id === courseId) ?? appStore.courses[0];

    const extracted = await extractDocumentToMarkdown(file);
    const title = file.name.replace(/\.(pdf|docx|pptx)$/i, '').replace(/[_-]+/g, ' ').trim();

    const doc: PdfDocument = {
      id: `doc-${Date.now()}`,
      title: title || file.name,
      fileName: file.name,
      fileType: extracted.fileType,
      sizeLabel: extracted.sizeLabel,
      courseId: courseId || targetCourse?.id || 'course-1',
      courseName: courseName || targetCourse?.name || 'Umum',
      pageCount: extracted.pageCount,
      hash: extracted.hash,
      markdown: extracted.markdown,
      createdAt: new Date().toISOString(),
    };

    documents.value = [doc, ...documents.value];
    await localStore.set(STORAGE_KEY, documents.value);
    return doc;
  }

  async function classifyFileCandidate(
    fileName: string,
    sourceFolder: FileSourceFolder,
  ): Promise<FileClassificationResult> {
    const appStore = useAppStore();
    await appStore.hydrate();
    return classifyIncomingFile({
      fileName,
      sourceFolder,
      courses: appStore.courses,
      apiKey: appStore.userGeminiApiKey || undefined,
    });
  }

  return {
    documents,
    hydrated,
    generationError,
    hydrate,
    uploadDocumentFile,
    classifyFileCandidate,
  };
});
