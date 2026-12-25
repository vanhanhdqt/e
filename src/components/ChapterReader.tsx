import { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  List,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
} from 'lucide-react';
import { ALL_CHAPTERS, BOOK_MODULES, getModuleById } from '../data/bookData';
import {
  Chapter,
  ContentBlock,
  FontSizeOption,
  StudyProgress,
  ViewRoute,
} from '../types/book';
import { InteractiveDiagram } from './InteractiveDiagrams';
import { ScientificImage } from './ScientificImage';

interface ChapterReaderProps {
  chapter: Chapter;
  progress: StudyProgress;
  onSelectChapter: (chapterNumber: number) => void;
  onToggleComplete: (chapterNumber: number) => void;
  onToggleBookmark: (chapterNumber: number) => void;
  onUpdateNote: (chapterNumber: number, note: string) => void;
  onChangeFontSize: (size: FontSizeOption) => void;
  onToggleTheme: () => void;
  onNavigate: (view: ViewRoute) => void;
}

export function ChapterReader({
  chapter,
  progress,
  onSelectChapter,
  onToggleComplete,
  onToggleBookmark,
  onUpdateNote,
  onChangeFontSize,
  onToggleTheme,
  onNavigate,
}: ChapterReaderProps) {
  const [focusMode, setFocusMode] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showCaseGuidance, setShowCaseGuidance] = useState(false);
  const [showQuickAnswer, setShowQuickAnswer] = useState(false);

  const isCompleted = progress.completedChapters.includes(chapter.number);
  const isBookmarked = progress.bookmarkedChapters.includes(chapter.number);
  const currentModule = getModuleById(chapter.moduleId);
  const isModuleStart =
    currentModule && currentModule.chapterRange[0] === chapter.number;
  const noteText = progress.notesByChapter[chapter.number] || '';

  const prevChapter = ALL_CHAPTERS.find((c) => c.number === chapter.number - 1);
  const nextChapter = ALL_CHAPTERS.find((c) => c.number === chapter.number + 1);

  useEffect(() => {
    setShowCaseGuidance(false);
    setShowQuickAnswer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.number]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPercent(0);
        return;
      }
      setScrollPercent(
        Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
      );
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapter.number]);

  const bodySizeClass =
    progress.fontSize === 'sm'
      ? 'text-[14.5px] leading-[1.72]'
      : progress.fontSize === 'lg'
        ? 'text-[17.5px] leading-[1.82]'
        : 'text-[16px] leading-[1.78]';

  const renderBlock = (block: ContentBlock, idx: number, isFirstIntro = false) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={idx}
            className={`${bodySizeClass} text-[#1E293B] dark:text-[#D5DFE8] ${
              isFirstIntro && !block.isBoldLead ? 'editorial-dropcap' : ''
            }`}
          >
            {block.isBoldLead && (
              <strong className="font-semibold text-[#0F172A] dark:text-[#FFFFFF]">
                {block.isBoldLead}{' '}
              </strong>
            )}
            {block.text}
          </p>
        );
      case 'list': {
        const ListTag = block.ordered ? 'ol' : 'ul';
        return (
          <ListTag
            key={idx}
            className={`space-y-2.5 pl-5 ${bodySizeClass} text-[#1E293B] dark:text-[#D5DFE8] ${
              block.ordered ? 'list-decimal' : 'list-disc'
            }`}
          >
            {block.items.map((item, i) => (
              <li key={i} className="pl-1">
                {item.lead && (
                  <strong className="font-semibold text-[#0F172A] dark:text-[#FFFFFF]">
                    {item.lead}:{' '}
                  </strong>
                )}
                {item.text}
              </li>
            ))}
          </ListTag>
        );
      }
      case 'table':
        return (
          <div key={idx} className="print-avoid-break my-6 overflow-x-auto">
            {block.caption && (
              <p className="mb-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {block.caption}
              </p>
            )}
            <table className="w-full min-w-[460px] border-collapse border-t border-b border-[#CBD5E1] text-left text-sm dark:border-[#334155]">
              <thead>
                <tr className="border-b border-[#CBD5E1] bg-[#F4F6F8] dark:border-[#334155] dark:bg-[#16202B]">
                  {block.headers.map((h) => (
                    <th
                      key={h}
                      className="px-4 py-2.5 text-xs font-semibold text-[#0F172A] dark:text-[#E6EDF3]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECF0] dark:divide-[#202B36]">
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="bg-white dark:bg-[#121A23]">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 align-top leading-relaxed ${
                          cIdx === 0
                            ? 'font-medium text-[#0F172A] dark:text-[#E6EDF3]'
                            : 'text-[#334155] dark:text-[#CBD5E1]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'note':
        return (
          <div
            key={idx}
            className="print-avoid-break my-6 rounded-md border border-[#CBD5E1] bg-[#F4F7FA] px-5 py-4 text-sm leading-relaxed text-[#1E293B] dark:border-[#2C3A48] dark:bg-[#16212C] dark:text-[#D5DFE8]"
          >
            <p className="mb-1 text-xs font-semibold text-[#1B4965] dark:text-[#7CC0E3]">
              {block.label}
            </p>
            <p>{block.text}</p>
          </div>
        );
      case 'diagram':
        return (
          <InteractiveDiagram
            key={idx}
            diagramId={block.diagramId}
            caption={block.caption}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {/* Thin sticky reading progress hairline below TopBar */}
      <div className="no-print sticky top-16 z-30 h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#1B4965] transition-[width] duration-150 dark:bg-[#7CC0E3]"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Reading Utility Toolbar */}
      <div className="no-print border-b border-[#DCE3E8] bg-[#FFFFFF] dark:border-[#24303C] dark:bg-[#10171F]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-xs text-[#475569] dark:text-[#94A3B8]">
            <button
              type="button"
              onClick={() => setMobileTocOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#DCE3E8] px-2.5 py-1.5 font-medium text-[#334155] hover:bg-[#F4F6F8] lg:hidden dark:border-[#24303C] dark:text-[#CBD5E1]"
            >
              <List className="h-3.5 w-3.5" />
              Danh sách chương
            </button>
            <span className="hidden sm:inline">
              {currentModule?.romanNumeral}
              <span className="mx-2" aria-hidden="true">·</span>
              Chương {chapter.number}/{ALL_CHAPTERS.length}
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="tabular-nums">{scrollPercent}% đã cuộn</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Font size selector */}
            <div
              className="inline-flex items-center rounded-md border border-[#DCE3E8] bg-[#F4F6F8] p-0.5 dark:border-[#24303C] dark:bg-[#17212B]"
              role="group"
              aria-label="Cỡ chữ đọc"
            >
              {(
                [
                  { id: 'sm', label: 'Nhỏ' },
                  { id: 'md', label: 'Vừa' },
                  { id: 'lg', label: 'Lớn' },
                ] as Array<{ id: FontSizeOption; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFontSize(opt.id)}
                  className={`cursor-pointer rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    progress.fontSize === opt.id
                      ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#233242] dark:text-[#7CC0E3]'
                      : 'text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Đổi chế độ sáng hoặc tối"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#DCE3E8] text-[#334155] hover:bg-[#F4F6F8] dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
            >
              {progress.theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setFocusMode((f) => !f)}
              className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-[#DCE3E8] px-2.5 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F4F6F8] lg:inline-flex dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
            >
              {focusMode ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  Hiện mục lục
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  Đọc tập trung
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(chapter.number)}
              aria-label={isBookmarked ? 'Bỏ đánh dấu chương' : 'Đánh dấu chương'}
              className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                isBookmarked
                  ? 'border-[#1B4965] bg-[#EEF3F6] text-[#1B4965] dark:border-[#7CC0E3] dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                  : 'border-[#DCE3E8] text-[#334155] hover:bg-[#F4F6F8] dark:border-[#24303C] dark:text-[#CBD5E1]'
              }`}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={isBookmarked ? 'currentColor' : 'none'}
              />
              <span className="hidden sm:inline">
                {isBookmarked ? 'Đã lưu' : 'Đánh dấu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile collapsible chapter list */}
      {mobileTocOpen && (
        <div className="no-print border-b border-[#DCE3E8] bg-[#F7F9FB] px-4 py-4 lg:hidden dark:border-[#24303C] dark:bg-[#121A23]">
          <div className="max-h-72 space-y-1 overflow-y-auto thin-scroll">
            {ALL_CHAPTERS.map((ch) => (
              <button
                key={ch.number}
                type="button"
                onClick={() => {
                  onSelectChapter(ch.number);
                  setMobileTocOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded px-3 py-2 text-left text-xs ${
                  ch.number === chapter.number
                    ? 'bg-[#1B4965] font-semibold text-white dark:bg-[#7CC0E3] dark:text-[#0D131A]'
                    : 'text-[#334155] hover:bg-[#E8EEF3] dark:text-[#CBD5E1] dark:hover:bg-[#1B2836]'
                }`}
              >
                <span className="truncate">
                  {ch.number}. {ch.title}
                </span>
                {progress.completedChapters.includes(ch.number) && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Layout: Sidebar TOC + Reading Paper */}
      <div
        className={`mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 ${
          focusMode
            ? 'flex justify-center'
            : 'grid gap-10 lg:grid-cols-12 lg:gap-12'
        }`}
      >
        {/* Left Sidebar TOC (Desktop) */}
        {!focusMode && (
          <aside className="no-print hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-8.5rem)] overflow-y-auto pr-2 thin-scroll">
              {BOOK_MODULES.map((mod) => {
                const modChapters = ALL_CHAPTERS.filter(
                  (c) => c.moduleId === mod.id
                );
                return (
                  <div key={mod.id} className="mb-6">
                    <p className="mb-2 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      {mod.romanNumeral} · {mod.subtitle}
                    </p>
                    <ul className="space-y-0.5">
                      {modChapters.map((ch) => {
                        const isActive = ch.number === chapter.number;
                        const isDone = progress.completedChapters.includes(
                          ch.number
                        );
                        return (
                          <li key={ch.number}>
                            <button
                              type="button"
                              onClick={() => onSelectChapter(ch.number)}
                              className={`flex w-full cursor-pointer items-start justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] leading-snug transition-colors ${
                                isActive
                                  ? 'bg-[#EEF3F6] font-semibold text-[#1B4965] dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                                  : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#16202B] dark:hover:text-[#E6EDF3]'
                              }`}
                            >
                              <span className="flex min-w-0 items-start gap-2">
                                <span className="font-mono-tabular mt-0.5 shrink-0 text-[11px] opacity-75">
                                  {String(ch.number).padStart(2, '0')}
                                </span>
                                <span className="line-clamp-2">{ch.title}</span>
                              </span>
                              {isDone && (
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4965] dark:text-[#7CC0E3]"
                                  aria-label="Đã hoàn thành"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              <div className="border-t border-[#DCE3E8] pt-4 dark:border-[#24303C]">
                <p className="mb-2 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  Thực hành & tra cứu
                </p>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="block w-full cursor-pointer rounded-md px-2.5 py-1.5 text-left text-[13px] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#16202B]"
                  >
                    21. Câu hỏi tự kiểm tra
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('glossary')}
                    className="block w-full cursor-pointer rounded-md px-2.5 py-1.5 text-left text-[13px] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#16202B]"
                  >
                    22. Thuật ngữ cốt lõi
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('references')}
                    className="block w-full cursor-pointer rounded-md px-2.5 py-1.5 text-left text-[13px] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#16202B]"
                  >
                    23. Tài liệu tham khảo
                  </button>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Main Reading Paper */}
        <article
          className={`w-full ${
            focusMode ? 'max-w-3xl' : 'lg:col-span-9'
          }`}
        >
          <div className="mx-auto max-w-[740px] rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] px-6 py-8 sm:px-10 sm:py-12 dark:border-[#24303C] dark:bg-[#121A23]">
            {/* Chapter Header */}
            <header className="border-b border-[#DCE3E8] pb-7 dark:border-[#24303C]">
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {currentModule?.romanNumeral}
                <span className="mx-2" aria-hidden="true">·</span>
                Chương {chapter.number}
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">{chapter.readMinutes} phút đọc</span>
              </p>
              <h1 className="font-serif-editorial text-balance mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#E6EDF3]">
                {chapter.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {chapter.summary}
              </p>
            </header>

            {/* Module opening illustration plate */}
            {isModuleStart && currentModule && (
              <div className="mt-8">
                <ScientificImage
                  src={currentModule.imageUrl}
                  alt={currentModule.imageAlt}
                  caption={currentModule.imageCaption}
                  priority
                />
              </div>
            )}

            {/* Learning Objectives (Pedagogical Training Block) */}
            <section className="mt-8 rounded-md border border-[#E2E8F0] bg-[#F7F9FB] p-5 dark:border-[#24303C] dark:bg-[#0F161E]">
              <h2 className="font-sans text-xs font-semibold text-[#1B4965] dark:text-[#7CC0E3]">
                Mục tiêu học tập sau chương này
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {chapter.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-tabular mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      0{idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Intro Narrative */}
            <div className="mt-8 space-y-5">
              {chapter.intro.map((block, idx) =>
                renderBlock(block, idx, idx === 0)
              )}
            </div>

            {/* Chapter Sections */}
            {chapter.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="mt-10">
                <h2 className="font-serif-editorial mb-4 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#E6EDF3]">
                  {sec.heading}
                </h2>
                <div className="space-y-4">
                  {sec.blocks.map((block, idx) => renderBlock(block, idx))}
                </div>
              </section>
            ))}

            {/* Pull Quote Key Takeaway */}
            <blockquote className="my-10 border-t border-b border-[#DCE3E8] py-6 text-center dark:border-[#24303C]">
              <p className="mb-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                Điểm cốt lõi cần nhớ
              </p>
              <p className="font-serif-editorial mx-auto max-w-xl text-xl leading-relaxed text-[#0F172A] italic dark:text-[#E6EDF3]">
                “{chapter.keyTakeaway}”
              </p>
            </blockquote>

            {/* Applied Training Case */}
            <section className="print-avoid-break rounded-md border border-[#DCE3E8] bg-[#F7F9FB] p-5 sm:p-6 dark:border-[#24303C] dark:bg-[#0F161E]">
              <p className="text-xs font-semibold text-[#1B4965] dark:text-[#7CC0E3]">
                Thực hành ứng dụng
              </p>
              <h3 className="font-serif-editorial mt-1 text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                {chapter.trainingCase.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {chapter.trainingCase.scenario}
              </p>
              <p className="mt-2.5 text-sm font-medium text-[#0F172A] dark:text-[#E6EDF3]">
                Câu hỏi: {chapter.trainingCase.prompt}
              </p>

              <button
                type="button"
                onClick={() => setShowCaseGuidance((v) => !v)}
                className="no-print mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#EEF3F6] dark:border-[#334155] dark:bg-[#17212B] dark:text-[#E6EDF3]"
              >
                {showCaseGuidance ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    Ẩn định hướng phân tích
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    Xem định hướng phân tích
                  </>
                )}
              </button>

              {(showCaseGuidance) && (
                <div className="mt-4 border-t border-[#DCE3E8] pt-3.5 text-sm leading-relaxed text-[#334155] dark:border-[#24303C] dark:text-[#CBD5E1]">
                  <strong className="font-semibold text-[#0F172A] dark:text-[#FFFFFF]">
                    Định hướng:{' '}
                  </strong>
                  {chapter.trainingCase.guidance}
                </div>
              )}
            </section>

            {/* Quick Recall Question */}
            <section className="no-print mt-5 rounded-md border border-[#DCE3E8] bg-white p-5 dark:border-[#24303C] dark:bg-[#121A23]">
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                Kiểm tra nhanh trí nhớ
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#0F172A] dark:text-[#E6EDF3]">
                {chapter.quickCheck.question}
              </p>
              <button
                type="button"
                onClick={() => setShowQuickAnswer((v) => !v)}
                className="mt-3 cursor-pointer text-xs font-semibold text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
              >
                {showQuickAnswer ? 'Ẩn gợi ý trả lời' : 'Xem gợi ý trả lời →'}
              </button>
              {showQuickAnswer && (
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {chapter.quickCheck.answer}
                </p>
              )}
            </section>

            {/* Personal Study Notes (saved to localStorage) */}
            <section className="no-print mt-8 border-t border-[#DCE3E8] pt-6 dark:border-[#24303C]">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor={`note-chapter-${chapter.number}`}
                  className="text-xs font-semibold text-[#0F172A] dark:text-[#E6EDF3]"
                >
                  Ghi chú học tập của bạn (tự động lưu trên trình duyệt)
                </label>
                <span className="font-mono-tabular text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  {noteText.length} ký tự
                </span>
              </div>
              <textarea
                id={`note-chapter-${chapter.number}`}
                rows={3}
                value={noteText}
                onChange={(e) => onUpdateNote(chapter.number, e.target.value)}
                placeholder="Ghi lại ý chính, thắc mắc cần tra cứu thêm hoặc ví dụ thực tế của riêng bạn..."
                className="w-full rounded-md border border-[#DCE3E8] bg-[#F7F9FB] px-3.5 py-2.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B4965] focus:bg-white focus:outline-none dark:border-[#24303C] dark:bg-[#0F161E] dark:text-[#E6EDF3] dark:focus:border-[#7CC0E3]"
              />
            </section>

            {/* Mark Complete + Prev/Next Chapter Navigation */}
            <div className="no-print mt-8 flex flex-col gap-4 border-t border-[#DCE3E8] pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#24303C]">
              <button
                type="button"
                onClick={() => onToggleComplete(chapter.number)}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isCompleted
                    ? 'border-[#1B4965] bg-[#1B4965] text-white dark:border-[#7CC0E3] dark:bg-[#7CC0E3] dark:text-[#0D131A]'
                    : 'border-[#1B4965] bg-white text-[#1B4965] hover:bg-[#EEF3F6] dark:border-[#7CC0E3] dark:bg-transparent dark:text-[#7CC0E3] dark:hover:bg-[#1B2836]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Đã hoàn thành chương' : 'Đánh dấu hoàn thành'}
              </button>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(prevChapter.number)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#DCE3E8] px-3.5 py-2 text-xs font-medium text-[#334155] hover:bg-[#F4F6F8] dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Chương {prevChapter.number}
                  </button>
                ) : (
                  <span />
                )}

                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(nextChapter.number)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] dark:bg-[#E6EDF3] dark:text-[#0D131A] dark:hover:bg-white"
                  >
                    Chương {nextChapter.number}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] dark:bg-[#E6EDF3] dark:text-[#0D131A] dark:hover:bg-white"
                  >
                    Làm tự kiểm tra
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
