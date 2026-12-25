// Temporary contract stub matching PLAN_CIGRA.md Section 3.6.
// TODO: Replace with the official module from dev-roby once merged into dev.

export type DocumentFileType = 'pdf' | 'docx' | 'pptx';
export type FileSourceFolder = 'edlink' | 'download' | 'whatsapp' | 'manual';
export type FileClassificationLayer = 'folder_rule' | 'offline_regex' | 'gemini_lite' | 'cache';

export interface FileClassificationResult {
  fileName: string;
  sourceFolder: FileSourceFolder;
  fileType: DocumentFileType | null;
  isAcademic: boolean;
  shouldIntercept: boolean;
  confidence: number;
  suggestedCourseId: string | null;
  suggestedCourseName: string | null;
  layer: FileClassificationLayer;
  reason: string;
}

export interface PdfDocument {
  id: string;
  title: string;
  fileName: string;
  fileType?: DocumentFileType;
  sizeLabel?: string;
  courseId: string;
  courseName: string;
  pageCount: number;
  hash: string;
  markdown: string;
  createdAt: string;
  isSample?: boolean;
}
