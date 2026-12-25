import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Search, X } from 'lucide-react';
import { ALL_CHAPTERS, BOOK_MODULES } from '../data/bookData';
import { ModuleId, StudyProgress, ViewRoute } from '../types/book';

interface TableOfContentsPageProps {
  progress: StudyProgress;
  onSelectChapter: (chapterNumber: number) => void;
  onToggleBookmark: (chapterNumber: number) => void;
  onNavigate: (view: ViewRoute) => void;
}

export function TableOfContentsPage({
  progress,
  onSelectChapter,
  onToggleBookmark,
  onNavigate,
}: TableOfContentsPageProps) {
  const [query, setQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<'all' | ModuleId>('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CHAPTERS.filter((ch) => {
      if (selectedModule !== 'all' && ch.moduleId !== selectedModule) {
        return false;
      }
      if (onlyBookmarked && !progress.bookmarkedChapters.includes(ch.number)) {
        return false;
      }
      if (!q) return true;
      const inTitle = ch.title.toLowerCase().includes(q);
      const inSummary = ch.summary.toLowerCase().includes(q);
      const inSections = ch.sections.some((s) =>
        s.heading.toLowerCase().includes(q)
      );
      return inTitle || inSummary || inSections;
    });
  }, [query, selectedModule, onlyBookmarked, progress.bookmarkedChapters]);

  const totalMinutes = filteredChapters.reduce((sum, c) => sum + c.readMinutes, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[#DCE3E8] pb-6 dark:border-[#24303C]">
        <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Cấu trúc giáo trình
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="tabular-nums">{filteredChapters.length} chương</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="tabular-nums">Ước tính {totalMinutes} phút đọc</span>
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#0F172A] sm:text-4xl dark:text-[#E6EDF3]">
          Mục lục toàn sách
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Tìm kiếm theo tên chương, mục nội dung hoặc lọc theo từng học phần và chương đã đánh dấu.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chương, chủ đề (ví dụ: tim, synapse, giấc ngủ)..."
            className="w-full rounded-md border border-[#DCE3E8] bg-white py-2 pr-9 pl-9 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B4965] focus:outline-none dark:border-[#24303C] dark:bg-[#121A23] dark:text-[#E6EDF3] dark:focus:border-[#7CC0E3]"
          />
          {query && (
            <button
              type="button"
              aria-label="Xóa từ khóa tìm kiếm"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#64748B] hover:text-[#0F172A] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap items-center rounded-md border border-[#DCE3E8] bg-[#EEF2F5] p-1 dark:border-[#24303C] dark:bg-[#121A23]">
            <button
              type="button"
              onClick={() => setSelectedModule('all')}
              className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedModule === 'all'
                  ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              Tất cả
            </button>
            {BOOK_MODULES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModule(m.id)}
                className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedModule === m.id
                    ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
                }`}
              >
                HP {idx + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              onlyBookmarked
                ? 'border-[#1B4965] bg-[#1B4965] text-white dark:border-[#7CC0E3] dark:bg-[#7CC0E3] dark:text-[#0D131A]'
                : 'border-[#DCE3E8] bg-white text-[#334155] hover:bg-[#F7F9FB] dark:border-[#24303C] dark:bg-[#121A23] dark:text-[#CBD5E1]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Đã đánh dấu ({progress.bookmarkedChapters.length})
          </button>
        </div>
      </div>

      {/* Chapter List */}
      <div className="mt-8 divide-y divide-[#DCE3E8] border-t border-b border-[#DCE3E8] dark:divide-[#24303C] dark:border-[#24303C]">
        {filteredChapters.length === 0 ? (
          <div className="py-14 text-center">
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              Không tìm thấy chương nào phù hợp với bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedModule('all');
                setOnlyBookmarked(false);
              }}
              className="mt-3 cursor-pointer text-xs font-semibold text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          filteredChapters.map((ch) => {
            const isDone = progress.completedChapters.includes(ch.number);
            const isBookmarked = progress.bookmarkedChapters.includes(ch.number);
            const hasNote = Boolean(progress.notesByChapter[ch.number]?.trim());
            const mod = BOOK_MODULES.find((m) => m.id === ch.moduleId);

            return (
              <div
                key={ch.number}
                className="group flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <button
                  type="button"
                  onClick={() => onSelectChapter(ch.number)}
                  className="flex flex-1 cursor-pointer items-start gap-4 text-left"
                >
                  <span className="font-mono-tabular mt-1 w-7 shrink-0 text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span>{mod?.romanNumeral}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{ch.readMinutes} phút đọc</span>
                      {hasNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#1B4965] dark:text-[#7CC0E3]">
                            Có ghi chú
                          </span>
                        </>
                      )}
                      {isDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#1B4965] dark:text-[#7CC0E3]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Đã hoàn thành
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="font-serif-editorial mt-1 text-lg font-semibold text-[#0F172A] transition-colors group-hover:text-[#1B4965] dark:text-[#E6EDF3] dark:group-hover:text-[#7CC0E3]">
                      {ch.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {ch.summary}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  aria-label={isBookmarked ? 'Bỏ đánh dấu chương' : 'Đánh dấu chương'}
                  onClick={() => onToggleBookmark(ch.number)}
                  className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                    isBookmarked
                      ? 'border-[#1B4965] bg-[#EEF3F6] text-[#1B4965] dark:border-[#7CC0E3] dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                      : 'border-[#DCE3E8] text-[#64748B] hover:border-[#94A3B8] hover:text-[#0F172A] dark:border-[#24303C] dark:text-[#94A3B8] dark:hover:text-white'
                  }`}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={isBookmarked ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Part 21–23 Appendix Navigation */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          {
            view: 'quiz' as ViewRoute,
            num: '21',
            title: 'Các câu hỏi tự kiểm tra',
            meta: '15 câu hỏi · có đáp án',
          },
          {
            view: 'glossary' as ViewRoute,
            num: '22',
            title: 'Thuật ngữ cốt lõi',
            meta: '22 thuật ngữ song ngữ',
          },
          {
            view: 'references' as ViewRoute,
            num: '23',
            title: 'Tài liệu tham khảo & Lời kết',
            meta: '5 nguồn kiểm chứng',
          },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => onNavigate(item.view)}
            className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#DCE3E8] bg-white p-4 text-left transition-colors hover:border-[#1B4965] dark:border-[#24303C] dark:bg-[#121A23] dark:hover:border-[#7CC0E3]"
          >
            <span className="font-mono-tabular text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              {item.num}
            </span>
            <div>
              <p className="font-serif-editorial text-sm font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                {item.title}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                {item.meta}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
