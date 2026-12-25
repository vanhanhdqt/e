import { ArrowRight, BookOpen, CheckCircle2, Moon, Sun } from 'lucide-react';
import {
  ALL_CHAPTERS,
  BOOK_METADATA,
  BOOK_MODULES,
  GLOSSARY_TERMS,
  HERO_COVER_IMAGE,
  QUIZ_QUESTIONS,
} from '../data/bookData';
import { StudyProgress, ViewRoute } from '../types/book';
import { ScientificImage } from './ScientificImage';

interface OverviewPageProps {
  progress: StudyProgress;
  onSelectChapter: (chapterNumber: number) => void;
  onNavigate: (view: ViewRoute) => void;
  onToggleTheme: () => void;
}

export function OverviewPage({
  progress,
  onSelectChapter,
  onNavigate,
  onToggleTheme,
}: OverviewPageProps) {
  const completedCount = progress.completedChapters.length;
  const totalChapters = ALL_CHAPTERS.length;
  const masteredQuizCount = Object.values(progress.quizGrades).filter(
    (g) => g === 'mastered'
  ).length;
  const percentComplete = Math.round((completedCount / totalChapters) * 100);
  const lastChapter =
    ALL_CHAPTERS.find((c) => c.number === progress.lastReadChapter) ||
    ALL_CHAPTERS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Editorial Hero — 2-column split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                {BOOK_METADATA.editionLabel}
                <span className="mx-2" aria-hidden="true">·</span>
                <span>23 phần nội dung</span>
              </p>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#DCE3E8] bg-white px-2.5 py-1 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F1F5F9] dark:border-[#24303C] dark:bg-[#121A23] dark:text-[#CBD5E1] dark:hover:bg-[#1A2530]"
                aria-label="Đổi chế độ sáng hoặc tối"
              >
                {progress.theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    Nền sáng
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    Nền tối
                  </>
                )}
              </button>
            </div>

            <h1 className="font-serif-editorial text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem] dark:text-[#E6EDF3]">
              {BOOK_METADATA.title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              {BOOK_METADATA.subtitle}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#475569] dark:text-[#94A3B8]">
              {BOOK_METADATA.goal}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectChapter(lastChapter.number)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#1B4965] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143A52] dark:bg-[#7CC0E3] dark:text-[#0D131A] dark:hover:bg-[#9FD0EA]"
              >
                <BookOpen className="h-4 w-4" />
                {completedCount > 0
                  ? `Đọc tiếp Chương ${lastChapter.number}`
                  : 'Bắt đầu Chương 1'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('toc')}
                className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[#94A3B8] py-1 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#1B4965] hover:text-[#1B4965] dark:border-[#475569] dark:text-[#E6EDF3] dark:hover:border-[#7CC0E3] dark:hover:text-[#7CC0E3]"
              >
                Xem toàn bộ mục lục
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-[#DCE3E8] pt-5 text-xs leading-relaxed text-[#64748B] dark:border-[#24303C] dark:text-[#94A3B8]">
            <p>
              <strong className="font-semibold text-[#334155] dark:text-[#CBD5E1]">
                Tài liệu tham khảo định hướng:
              </strong>{' '}
              <span className="italic">The Body: A Guide for Occupants</span> – Bill Bryson (2019)
            </p>
            <p className="mt-1">{BOOK_METADATA.documentType}</p>
          </div>
        </div>

        {/* Right Column — Archival cover illustration plate */}
        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-lg border border-[#DCE3E8] bg-[#F4F6F7] p-2.5 dark:border-[#24303C] dark:bg-[#E7ECEF]">
            <img
              src={HERO_COVER_IMAGE}
              alt="Minh họa giải phẫu học nghệ thuật cho bìa Cẩm nang chuyên sâu về cơ thể người"
              referrerPolicy="no-referrer"
              className="h-full max-h-[540px] w-full rounded object-cover object-center lg:max-h-none"
            />
          </div>
        </div>
      </section>

      {/* Full-width 4-column training summary row */}
      <section
        aria-label="Cấu trúc và tiến độ đào tạo"
        className="mt-12 grid grid-cols-2 divide-y divide-[#DCE3E8] overflow-hidden rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-[#24303C] dark:border-[#24303C] dark:bg-[#121A23]"
      >
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Chương đào tạo
          </p>
          <p className="font-mono-tabular mt-1.5 text-2xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            {completedCount}/{totalChapters}
          </p>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
            Hoàn thành {percentComplete}%
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Học phần chuyên đề
          </p>
          <p className="font-mono-tabular mt-1.5 text-2xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            {BOOK_MODULES.length}
          </p>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
            Từ tế bào đến y học
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('quiz')}
          className="cursor-pointer p-5 text-left transition-colors hover:bg-[#F7F9FB] sm:p-6 dark:hover:bg-[#17212B]"
        >
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Câu hỏi tự kiểm tra
          </p>
          <p className="font-mono-tabular mt-1.5 text-2xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            {masteredQuizCount}/{QUIZ_QUESTIONS.length}
          </p>
          <p className="mt-1 text-xs font-medium text-[#1B4965] dark:text-[#7CC0E3]">
            Đã nắm vững →
          </p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('glossary')}
          className="cursor-pointer p-5 text-left transition-colors hover:bg-[#F7F9FB] sm:p-6 dark:hover:bg-[#17212B]"
        >
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Thuật ngữ cốt lõi
          </p>
          <p className="font-mono-tabular mt-1.5 text-2xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            {GLOSSARY_TERMS.length}
          </p>
          <p className="mt-1 text-xs font-medium text-[#1B4965] dark:text-[#7CC0E3]">
            Tra cứu nhanh →
          </p>
        </button>
      </section>

      {/* Thin progress line */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E2934]">
        <div
          className="h-full bg-[#1B4965] transition-all duration-300 dark:bg-[#7CC0E3]"
          style={{ width: `${percentComplete}%` }}
        />
      </div>

      {/* Four Learning Modules Grid */}
      <section className="mt-16">
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#DCE3E8] pb-4 sm:flex-row sm:items-end dark:border-[#24303C]">
          <div>
            <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Lộ trình huấn luyện
            </p>
            <h2 className="font-serif-editorial mt-1 text-2xl font-semibold text-[#0F172A] sm:text-3xl dark:text-[#E6EDF3]">
              Bốn học phần trọng tâm
            </h2>
          </div>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Tích hợp 5 sơ đồ tương tác và tình huống thực hành từng chương.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {BOOK_MODULES.map((mod) => {
            const moduleChapters = ALL_CHAPTERS.filter(
              (c) => c.moduleId === mod.id
            );
            const moduleDone = moduleChapters.filter((c) =>
              progress.completedChapters.includes(c.number)
            ).length;

            return (
              <article
                key={mod.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] dark:border-[#24303C] dark:bg-[#121A23]"
              >
                <div className="p-3 pb-0">
                  <ScientificImage
                    src={mod.imageUrl}
                    alt={mod.imageAlt}
                    aspectClass="aspect-[16/9]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span>
                      {mod.romanNumeral}
                      <span className="mx-2" aria-hidden="true">·</span>
                      {mod.subtitle}
                    </span>
                    <span className="font-mono-tabular">
                      {moduleDone}/{moduleChapters.length} chương
                    </span>
                  </div>

                  <h3 className="font-serif-editorial mt-2 text-xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {mod.description}
                  </p>

                  {/* Chapter quick list */}
                  <ul className="mt-5 divide-y divide-[#EEF2F5] border-t border-[#EEF2F5] dark:divide-[#202B36] dark:border-[#202B36]">
                    {moduleChapters.map((ch) => {
                      const isDone = progress.completedChapters.includes(ch.number);
                      return (
                        <li key={ch.number}>
                          <button
                            type="button"
                            onClick={() => onSelectChapter(ch.number)}
                            className="flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left text-sm transition-colors hover:text-[#1B4965] dark:hover:text-[#7CC0E3]"
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span className="font-mono-tabular shrink-0 text-xs text-[#64748B] dark:text-[#94A3B8]">
                                {String(ch.number).padStart(2, '0')}
                              </span>
                              <span className="truncate font-medium text-[#1E293B] dark:text-[#E2E8F0]">
                                {ch.title}
                              </span>
                            </span>
                            <span className="flex shrink-0 items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                              {isDone && (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 text-[#1B4965] dark:text-[#7CC0E3]"
                                  aria-label="Đã hoàn thành"
                                />
                              )}
                              <span className="font-mono-tabular">{ch.readMinutes}p</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Secondary quick access to Assessment, Glossary, References & Epilogue */}
      <section className="mt-16 grid gap-6 border-t border-[#DCE3E8] pt-10 md:grid-cols-3 dark:border-[#24303C]">
        <button
          type="button"
          onClick={() => onNavigate('quiz')}
          className="cursor-pointer rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] p-6 text-left transition-colors hover:border-[#1B4965] dark:border-[#24303C] dark:bg-[#121A23] dark:hover:border-[#7CC0E3]"
        >
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Phần 21
          </p>
          <h3 className="font-serif-editorial mt-1.5 text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Các câu hỏi tự kiểm tra
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Ôn luyện 15 câu hỏi trọng tâm theo chế độ thẻ ghi nhớ, viết câu trả lời đối chiếu và đánh dấu mức độ nắm vững.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('glossary')}
          className="cursor-pointer rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] p-6 text-left transition-colors hover:border-[#1B4965] dark:border-[#24303C] dark:bg-[#121A23] dark:hover:border-[#7CC0E3]"
        >
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Phần 22
          </p>
          <h3 className="font-serif-editorial mt-1.5 text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Thuật ngữ cốt lõi
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Từ điển song ngữ Anh – Việt gồm 22 khái niệm nền tảng có lọc theo nhóm chủ đề và liên kết ngược về từng chương.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('references')}
          className="cursor-pointer rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] p-6 text-left transition-colors hover:border-[#1B4965] dark:border-[#24303C] dark:bg-[#121A23] dark:hover:border-[#7CC0E3]"
        >
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Phần 23 & Lời kết
          </p>
          <h3 className="font-serif-editorial mt-1.5 text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Tài liệu tham khảo & đọc thêm
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Nguồn kiểm chứng từ MedlinePlus, NCI SEER, Cleveland Clinic, cách đọc tài liệu khoa học và lời kết toàn sách.
          </p>
        </button>
      </section>
    </div>
  );
}
