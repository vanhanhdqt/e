export type ViewRoute =
  | 'overview'
  | 'toc'
  | 'reader'
  | 'quiz'
  | 'glossary'
  | 'references';

export type ModuleId = 'module-1' | 'module-2' | 'module-3' | 'module-4';

export type FontSizeOption = 'sm' | 'md' | 'lg';

export interface BookModule {
  id: ModuleId;
  romanNumeral: string;
  title: string;
  subtitle: string;
  description: string;
  chapterRange: [number, number];
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  learningOutcomes: string[];
}

export type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
      isBoldLead?: string;
    }
  | {
      type: 'list';
      items: Array<{ lead?: string; text: string }>;
      ordered?: boolean;
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
      caption?: string;
    }
  | {
      type: 'note';
      label: string;
      text: string;
    }
  | {
      type: 'diagram';
      diagramId:
        | 'homeostasis'
        | 'circulation'
        | 'immunity'
        | 'digestion'
        | 'sleep';
      caption: string;
    };

export interface ChapterSection {
  id: string;
  heading: string;
  blocks: ContentBlock[];
}

export interface TrainingCase {
  title: string;
  scenario: string;
  prompt: string;
  guidance: string;
}

export interface QuickCheck {
  question: string;
  answer: string;
}

export interface Chapter {
  number: number;
  slug: string;
  moduleId: ModuleId;
  title: string;
  summary: string;
  readMinutes: number;
  learningObjectives: string[];
  intro: ContentBlock[];
  sections: ChapterSection[];
  trainingCase: TrainingCase;
  quickCheck: QuickCheck;
  keyTakeaway: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  answer: string;
  chapterNumber: number;
  topic: string;
  hint: string;
}

export type GlossaryCategory =
  | 'Tất cả'
  | 'Cấu trúc'
  | 'Chức năng'
  | 'Di truyền'
  | 'Thần kinh'
  | 'Bệnh học';

export interface GlossaryTerm {
  id: string;
  term: string;
  vietnamese: string;
  shortDefinition: string;
  extendedNote: string;
  category: Exclude<GlossaryCategory, 'Tất cả'>;
  chapterNumber: number;
}

export interface ReferenceItem {
  id: number;
  group: 'Tác phẩm định hướng' | 'Giải phẫu và sinh lý học';
  citation: string;
  note: string;
  url: string;
  linkLabel: string;
}

export type SelfGrade = 'mastered' | 'review';

export interface StudyProgress {
  completedChapters: number[];
  bookmarkedChapters: number[];
  notesByChapter: Record<number, string>;
  quizGrades: Record<number, SelfGrade>;
  quizDraftAnswers: Record<number, string>;
  lastReadChapter: number;
  fontSize: FontSizeOption;
  theme: 'light' | 'dark';
}
