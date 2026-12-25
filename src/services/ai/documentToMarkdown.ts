// Temporary contract stub matching PLAN_CIGRA.md Section 3.6.
// TODO: Replace with the official module from dev-roby once merged into dev.

import type { DocumentFileType } from '@/types/ai';

export const SUPPORTED_DOCUMENT_ACCEPT =
  '.pdf,.docx,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation';

export function detectDocumentFileType(fileName: string): DocumentFileType | null {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith('.pdf')) return 'pdf';
  if (lower.endsWith('.docx')) return 'docx';
  if (lower.endsWith('.pptx')) return 'pptx';
  return null;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function simpleHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}

export async function extractDocumentToMarkdown(file: File): Promise<{
  markdown: string;
  pageCount: number;
  hash: string;
  fileType: DocumentFileType;
  sizeLabel: string;
}> {
  const fileType = detectDocumentFileType(file.name);
  if (!fileType) {
    throw new Error('Format file belum didukung. Gunakan PDF, DOCX, atau PPTX.');
  }

  const sizeLabel = formatFileSize(file.size);
  const hash = simpleHash(`${file.name}:${file.size}:${file.lastModified}`);
  const estimatedPages = Math.max(1, Math.min(120, Math.round(file.size / 180_000) || 1));
  const title = file.name.replace(/\.(pdf|docx|pptx)$/i, '').replace(/[_-]+/g, ' ').trim();

  const markdown = [
    `# ${title || file.name}`,
    '',
    `- **Nama File:** ${file.name}`,
    `- **Tipe:** ${fileType.toUpperCase()}`,
    `- **Ukuran:** ${sizeLabel}`,
    `- **Estimasi Halaman:** ${estimatedPages} hal`,
    '',
    '> Ringkasan lokal sementara (stub offline sebelum modul ekstraksi `dev-roby` di-merge).',
  ].join('\n');

  return {
    markdown,
    pageCount: estimatedPages,
    hash,
    fileType,
    sizeLabel,
  };
}
