// Temporary contract stub matching PLAN_CIGRA.md Section 3.6.
// TODO: Replace with the official module from dev-roby once merged into dev.

import type { Course } from '@/stores/useAppStore';
import type { FileClassificationResult, FileSourceFolder } from '@/types/ai';
import { detectDocumentFileType } from '@/services/ai/documentToMarkdown';

const NON_ACADEMIC_REGEX =
  /\b(struk|invoice|resi|tiket|ktp|nota|kwitansi|billing|transfer|pembayaran|bukti|faktur|npwp|bpjs|boarding)\b/i;

const ACADEMIC_REGEX =
  /\b(modul|materi|kuliah|pertemuan|bab|tugas|makalah|jurnal|skripsi|proposal|silabus|rps|uts|uas|kuis|praktikum|presentasi|slide|summary|ringkasan|pemasaran|marketing|segmentasi|sim|erp|sistem\s*informasi|riset\s*operasi|simplex|kewirausahaan|bisnis|bmc)\b/i;

const COURSE_KEYWORDS: Array<{ id: string; pattern: RegExp }> = [
  { id: 'course-1', pattern: /\b(pemasaran|marketing|segmentasi|branding|promosi|pasar)\b/i },
  { id: 'course-2', pattern: /\b(sim|erp|sistem\s*informasi|database|basis\s*data|uml|dfd)\b/i },
  { id: 'course-3', pattern: /\b(riset\s*operasi|simplex|optimasi|linear|antrian|matriks)\b/i },
  { id: 'course-4', pattern: /\b(kewirausahaan|wirausaha|bmc|startup|business\s*model|pitch)\b/i },
];

function matchCourse(fileName: string, courses: Course[]): Course | null {
  for (const rule of COURSE_KEYWORDS) {
    if (rule.pattern.test(fileName)) {
      const found = courses.find((c) => c.id === rule.id);
      if (found) return found;
    }
  }
  const normalized = fileName.toLowerCase().replace(/[_-]+/g, ' ');
  return (
    courses.find((course) =>
      course.name
        .toLowerCase()
        .split(/\s+/)
        .some((word) => word.length > 3 && normalized.includes(word)),
    ) ?? null
  );
}

export async function classifyIncomingFile(params: {
  fileName: string;
  sourceFolder: FileSourceFolder;
  courses: Course[];
  apiKey?: string;
}): Promise<FileClassificationResult> {
  const { fileName, sourceFolder, courses } = params;
  const fileType = detectDocumentFileType(fileName);

  // Layer 0: extension & folder rule (0 token)
  if (!fileType) {
    return {
      fileName,
      sourceFolder,
      fileType: null,
      isAcademic: false,
      shouldIntercept: false,
      confidence: 0.99,
      suggestedCourseId: null,
      suggestedCourseName: null,
      layer: 'folder_rule',
      reason: 'Ekstensi file bukan PDF, DOCX, atau PPTX.',
    };
  }

  const matchedCourse = matchCourse(fileName, courses);

  if (sourceFolder === 'edlink') {
    const fallbackCourse = matchedCourse ?? courses[0] ?? null;
    return {
      fileName,
      sourceFolder,
      fileType,
      isAcademic: true,
      shouldIntercept: true,
      confidence: 0.98,
      suggestedCourseId: fallbackCourse?.id ?? null,
      suggestedCourseName: fallbackCourse?.name ?? null,
      layer: 'folder_rule',
      reason: 'Berasal dari folder SEVIMA EdLink.',
    };
  }

  // Layer 1: offline regex (0 token)
  if (NON_ACADEMIC_REGEX.test(fileName)) {
    return {
      fileName,
      sourceFolder,
      fileType,
      isAcademic: false,
      shouldIntercept: false,
      confidence: 0.94,
      suggestedCourseId: null,
      suggestedCourseName: null,
      layer: 'offline_regex',
      reason: 'Terdeteksi sebagai dokumen pribadi/transaksi (non-akademik).',
    };
  }

  if (ACADEMIC_REGEX.test(fileName) || matchedCourse) {
    const fallbackCourse = matchedCourse ?? courses[0] ?? null;
    return {
      fileName,
      sourceFolder,
      fileType,
      isAcademic: true,
      shouldIntercept: true,
      confidence: matchedCourse ? 0.9 : 0.8,
      suggestedCourseId: fallbackCourse?.id ?? null,
      suggestedCourseName: fallbackCourse?.name ?? null,
      layer: 'offline_regex',
      reason: matchedCourse
        ? `Cocok dengan kata kunci mata kuliah ${matchedCourse.name}.`
        : 'Mengandung kata kunci akademik.',
    };
  }

  return {
    fileName,
    sourceFolder,
    fileType,
    isAcademic: false,
    shouldIntercept: false,
    confidence: 0.45,
    suggestedCourseId: courses[0]?.id ?? null,
    suggestedCourseName: courses[0]?.name ?? null,
    layer: 'offline_regex',
    reason: 'Nama file ambigu (stub offline tanpa klasifikasi Gemini Lite).',
  };
}
