import { useEffect, useState } from 'react';
import { ChapterReader } from './components/ChapterReader';
import { ExportModal } from './components/ExportModal';
import { FullBookPrintView } from './components/FullBookPrintView';
import { GlossaryPage } from './components/GlossaryPage';
import { OverviewPage } from './components/OverviewPage';
import { QuizPage } from './components/QuizPage';
import { ReferencesPage } from './components/ReferencesPage';
import { TableOfContentsPage } from './components/TableOfContentsPage';
import { TopBar } from './components/TopBar';
import { ALL_CHAPTERS, BOOK_METADATA, getChapterByNumber } from './data/bookData';
import { FontSizeOption, SelfGrade, StudyProgress, ViewRoute } from './types/book';

const STORAGE_KEY = 'cam-nang-co-the-nguoi-progress-v1';

const DEFAULT_PROGRESS: StudyProgress = {
  completedChapters: [],
  bookmarkedChapters: [],
  notesByChapter: {},
  quizGrades: {},
  quizDraftAnswers: {},
  lastReadChapter: 1,
  fontSize: 'md',
  theme: 'light',
};

function loadInitialProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters)
        ? parsed.completedChapters
        : [],
      bookmarkedChapters: Array.isArray(parsed.bookmarkedChapters)
        ? parsed.bookmarkedChapters
        : [],
      notesByChapter:
        parsed.notesByChapter && typeof parsed.notesByChapter === 'object'
          ? parsed.notesByChapter
          : {},
      quizGrades:
        parsed.quizGrades && typeof parsed.quizGrades === 'object'
          ? parsed.quizGrades
          : {},
      quizDraftAnswers:
        parsed.quizDraftAnswers && typeof parsed.quizDraftAnswers === 'object'
          ? parsed.quizDraftAnswers
          : {},
      lastReadChapter:
        typeof parsed.lastReadChapter === 'number' &&
        parsed.lastReadChapter >= 1 &&
        parsed.lastReadChapter <= ALL_CHAPTERS.length
          ? parsed.lastReadChapter
          : 1,
      fontSize:
        parsed.fontSize === 'sm' ||
        parsed.fontSize === 'md' ||
        parsed.fontSize === 'lg'
          ? parsed.fontSize
          : 'md',
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<StudyProgress>(loadInitialProgress);
  const [activeView, setActiveView] = useState<ViewRoute>('overview');
  const [activeChapterNum, setActiveChapterNum] = useState<number>(
    () => progress.lastReadChapter || 1
  );
  const [exportOpen, setExportOpen] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  // Persist progress in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress]);

  const handleNavigate = (view: ViewRoute) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapterNumber: number) => {
    setActiveChapterNum(chapterNumber);
    setActiveView('reader');
    setProgress((prev) => ({
      ...prev,
      lastReadChapter: chapterNumber,
    }));
  };

  const handleToggleComplete = (chapterNumber: number) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterNumber);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((n) => n !== chapterNumber)
          : [...prev.completedChapters, chapterNumber].sort((a, b) => a - b),
      };
    });
  };

  const handleToggleBookmark = (chapterNumber: number) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedChapters.includes(chapterNumber);
      return {
        ...prev,
        bookmarkedChapters: exists
          ? prev.bookmarkedChapters.filter((n) => n !== chapterNumber)
          : [...prev.bookmarkedChapters, chapterNumber].sort((a, b) => a - b),
      };
    });
  };

  const handleUpdateNote = (chapterNumber: number, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notesByChapter: {
        ...prev.notesByChapter,
        [chapterNumber]: note,
      },
    }));
  };

  const handleSetQuizGrade = (questionId: number, grade: SelfGrade) => {
    setProgress((prev) => ({
      ...prev,
      quizGrades: {
        ...prev.quizGrades,
        [questionId]: grade,
      },
    }));
  };

  const handleSetQuizDraft = (questionId: number, draft: string) => {
    setProgress((prev) => ({
      ...prev,
      quizDraftAnswers: {
        ...prev.quizDraftAnswers,
        [questionId]: draft,
      },
    }));
  };

  const handleChangeFontSize = (size: FontSizeOption) => {
    setProgress((prev) => ({ ...prev, fontSize: size }));
  };

  const handleToggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleResetProgress = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      theme: prev.theme,
      fontSize: prev.fontSize,
    }));
    setActiveChapterNum(1);
  };

  const activeChapter = getChapterByNumber(activeChapterNum) || ALL_CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#0F172A] transition-colors duration-200 dark:bg-[#0D131A] dark:text-[#E6EDF3]">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenExport={() => setExportOpen(true)}
      />

      <main className="no-print min-h-[calc(100vh-140px)]">
        {activeView === 'overview' && (
          <OverviewPage
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onNavigate={handleNavigate}
            onToggleTheme={handleToggleTheme}
          />
        )}

        {activeView === 'toc' && (
          <TableOfContentsPage
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onToggleBookmark={handleToggleBookmark}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'reader' && (
          <ChapterReader
            chapter={activeChapter}
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onUpdateNote={handleUpdateNote}
            onChangeFontSize={handleChangeFontSize}
            onToggleTheme={handleToggleTheme}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'quiz' && (
          <QuizPage
            progress={progress}
            onSetQuizGrade={handleSetQuizGrade}
            onSetQuizDraft={handleSetQuizDraft}
            onSelectChapter={handleSelectChapter}
          />
        )}

        {activeView === 'glossary' && (
          <GlossaryPage onSelectChapter={handleSelectChapter} />
        )}

        {activeView === 'references' && <ReferencesPage />}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print mt-12 border-t border-[#DCE3E8] bg-[#FFFFFF] dark:border-[#24303C] dark:bg-[#0F161E]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-[#94A3B8]">
          <div className="max-w-2xl leading-relaxed">
            <p className="font-medium text-[#334155] dark:text-[#CBD5E1]">
              {BOOK_METADATA.title}
            </p>
            <p className="mt-1">{BOOK_METADATA.disclaimer}</p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('toc')}
              className="cursor-pointer hover:text-[#0F172A] dark:hover:text-[#E6EDF3]"
            >
              Mục lục
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('references')}
              className="cursor-pointer hover:text-[#0F172A] dark:hover:text-[#E6EDF3]"
            >
              Tham khảo
            </button>
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="cursor-pointer hover:text-[#0F172A] dark:hover:text-[#E6EDF3]"
            >
              Xuất sách
            </button>
          </div>
        </div>
      </footer>

      {/* Dedicated Full Book Print View */}
      <FullBookPrintView />

      {/* Export / Print / Backup Modal */}
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        progress={progress}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
