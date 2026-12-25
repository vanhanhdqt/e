import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/bookData';
import { SelfGrade, StudyProgress } from '../types/book';

interface QuizPageProps {
  progress: StudyProgress;
  onSetQuizGrade: (questionId: number, grade: SelfGrade) => void;
  onSetQuizDraft: (questionId: number, draft: string) => void;
  onSelectChapter: (chapterNumber: number) => void;
}

type QuizMode = 'practice' | 'sheet';
type QuizFilter = 'all' | 'mastered' | 'review' | 'pending';

export function QuizPage({
  progress,
  onSetQuizGrade,
  onSetQuizDraft,
  onSelectChapter,
}: QuizPageProps) {
  const [mode, setMode] = useState<QuizMode>('practice');
  const [filter, setFilter] = useState<QuizFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const grade = progress.quizGrades[q.id];
      if (filter === 'mastered') return grade === 'mastered';
      if (filter === 'review') return grade === 'review';
      if (filter === 'pending') return !grade;
      return true;
    });
  }, [filter, progress.quizGrades]);

  const safeIndex =
    filteredQuestions.length > 0
      ? Math.min(currentIndex, filteredQuestions.length - 1)
      : 0;
  const activeQuestion = filteredQuestions[safeIndex];

  const masteredCount = QUIZ_QUESTIONS.filter(
    (q) => progress.quizGrades[q.id] === 'mastered'
  ).length;
  const reviewCount = QUIZ_QUESTIONS.filter(
    (q) => progress.quizGrades[q.id] === 'review'
  ).length;
  const pendingCount = QUIZ_QUESTIONS.length - masteredCount - reviewCount;

  const toggleReveal = (id: number) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[#DCE3E8] pb-6 dark:border-[#24303C]">
        <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Phần 21
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="tabular-nums">{QUIZ_QUESTIONS.length} câu hỏi trọng tâm</span>
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#0F172A] sm:text-4xl dark:text-[#E6EDF3]">
          Các câu hỏi tự kiểm tra
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Tự diễn đạt câu trả lời trước khi mở gợi ý đáp án ngắn để củng cố trí nhớ dài hạn, sau đó tự đánh giá mức độ nắm vững từng câu.
        </p>
      </div>

      {/* Summary Metrics Strip */}
      <div className="mt-6 grid grid-cols-3 divide-x divide-[#DCE3E8] rounded-lg border border-[#DCE3E8] bg-white dark:divide-[#24303C] dark:border-[#24303C] dark:bg-[#121A23]">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Đã nắm vững</p>
          <p className="font-mono-tabular mt-1 text-xl font-semibold text-[#1B4965] dark:text-[#7CC0E3]">
            {masteredCount}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Cần ôn lại</p>
          <p className="font-mono-tabular mt-1 text-xl font-semibold text-[#B45309] dark:text-[#FBBF24]">
            {reviewCount}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Chưa trả lời</p>
          <p className="font-mono-tabular mt-1 text-xl font-semibold text-[#334155] dark:text-[#CBD5E1]">
            {pendingCount}
          </p>
        </div>
      </div>

      {/* Controls: Mode & Filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-md border border-[#DCE3E8] bg-[#EEF2F5] p-1 dark:border-[#24303C] dark:bg-[#121A23]">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'practice'
                ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
            }`}
          >
            Luyện từng câu
          </button>
          <button
            type="button"
            onClick={() => setMode('sheet')}
            className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'sheet'
                ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
            }`}
          >
            Danh sách toàn bộ
          </button>
        </div>

        <div className="inline-flex flex-wrap rounded-md border border-[#DCE3E8] bg-[#EEF2F5] p-1 dark:border-[#24303C] dark:bg-[#121A23]">
          {(
            [
              { id: 'all', label: `Tất cả (${QUIZ_QUESTIONS.length})` },
              { id: 'pending', label: `Chưa làm (${pendingCount})` },
              { id: 'review', label: `Cần ôn (${reviewCount})` },
              { id: 'mastered', label: `Nắm vững (${masteredCount})` },
            ] as Array<{ id: QuizFilter; label: string }>
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setCurrentIndex(0);
                setShowHint(false);
              }}
              className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                filter === f.id
                  ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty filter state */}
      {filteredQuestions.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[#DCE3E8] bg-white px-6 py-12 text-center dark:border-[#24303C] dark:bg-[#121A23]">
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Không có câu hỏi nào trong nhóm lọc này.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-3 cursor-pointer text-xs font-semibold text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
          >
            Xem lại tất cả 15 câu hỏi
          </button>
        </div>
      ) : mode === 'practice' && activeQuestion ? (
        <div className="mt-8 rounded-lg border border-[#DCE3E8] bg-white p-6 sm:p-8 dark:border-[#24303C] dark:bg-[#121A23]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span>
              Câu{' '}
              <span className="font-mono-tabular font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                {safeIndex + 1}/{filteredQuestions.length}
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>#{activeQuestion.id}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{activeQuestion.topic}</span>
            </span>
            <button
              type="button"
              onClick={() => onSelectChapter(activeQuestion.chapterNumber)}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
            >
              Ôn lại Chương {activeQuestion.chapterNumber}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <h2 className="font-serif-editorial mt-5 text-2xl font-semibold leading-snug text-[#0F172A] dark:text-[#E6EDF3]">
            {activeQuestion.question}
          </h2>

          <div className="mt-6">
            <label
              htmlFor="quiz-draft"
              className="mb-1.5 block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
            >
              Câu trả lời nháp của bạn (tùy chọn — lưu tự động)
            </label>
            <textarea
              id="quiz-draft"
              rows={3}
              value={progress.quizDraftAnswers[activeQuestion.id] || ''}
              onChange={(e) => onSetQuizDraft(activeQuestion.id, e.target.value)}
              placeholder="Gõ ngắn gọn ý chính trước khi đối chiếu gợi ý đáp án..."
              className="w-full rounded-md border border-[#DCE3E8] bg-[#F7F9FB] px-3.5 py-2.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B4965] focus:bg-white focus:outline-none dark:border-[#24303C] dark:bg-[#0F161E] dark:text-[#E6EDF3] dark:focus:border-[#7CC0E3]"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleReveal(activeQuestion.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#1B4965] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143A52] dark:bg-[#7CC0E3] dark:text-[#0D131A]"
            >
              {revealedIds.includes(activeQuestion.id) ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Ẩn đáp án gợi ý
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Đối chiếu đáp án gợi ý
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="cursor-pointer rounded-md border border-[#DCE3E8] px-3 py-2 text-xs font-medium text-[#334155] hover:bg-[#F7F9FB] dark:border-[#24303C] dark:text-[#CBD5E1]"
            >
              {showHint ? 'Ẩn gợi ý tư duy' : 'Gợi ý tư duy'}
            </button>
          </div>

          {showHint && (
            <p className="mt-4 rounded-md bg-[#F4F6F8] px-4 py-3 text-xs leading-relaxed text-[#475569] dark:bg-[#0F161E] dark:text-[#94A3B8]">
              <strong className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                Gợi ý:{' '}
              </strong>
              {activeQuestion.hint}
            </p>
          )}

          {revealedIds.includes(activeQuestion.id) && (
            <div className="mt-5 rounded-md border border-[#CBD5E1] bg-[#F4F7FA] p-5 dark:border-[#2A3A4A] dark:bg-[#15202B]">
              <p className="text-xs font-semibold text-[#1B4965] dark:text-[#7CC0E3]">
                Gợi ý đáp án ngắn
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A] dark:text-[#E6EDF3]">
                {activeQuestion.answer}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCE3E8] pt-4 dark:border-[#24303C]">
                <span className="mr-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Tự đánh giá:
                </span>
                <button
                  type="button"
                  onClick={() => onSetQuizGrade(activeQuestion.id, 'mastered')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    progress.quizGrades[activeQuestion.id] === 'mastered'
                      ? 'border-[#1B4965] bg-[#1B4965] text-white dark:border-[#7CC0E3] dark:bg-[#7CC0E3] dark:text-[#0D131A]'
                      : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#1B4965] dark:border-[#334155] dark:bg-[#17212B] dark:text-[#CBD5E1]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Đã nắm vững
                </button>
                <button
                  type="button"
                  onClick={() => onSetQuizGrade(activeQuestion.id, 'review')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                    progress.quizGrades[activeQuestion.id] === 'review'
                      ? 'border-[#B45309] bg-[#B45309] text-white dark:border-[#FBBF24] dark:bg-[#FBBF24] dark:text-[#0D131A]'
                      : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#B45309] dark:border-[#334155] dark:bg-[#17212B] dark:text-[#CBD5E1]'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Cần ôn lại
                </button>
              </div>
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-[#E6ECF0] pt-5 dark:border-[#202B36]">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => {
                setCurrentIndex((i) => Math.max(0, i - 1));
                setShowHint(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#DCE3E8] px-3.5 py-2 text-xs font-medium text-[#334155] hover:bg-[#F4F6F8] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#24303C] dark:text-[#CBD5E1]"
            >
              <ChevronLeft className="h-4 w-4" />
              Câu trước
            </button>

            <button
              type="button"
              disabled={safeIndex >= filteredQuestions.length - 1}
              onClick={() => {
                setCurrentIndex((i) =>
                  Math.min(filteredQuestions.length - 1, i + 1)
                );
                setShowHint(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#E6EDF3] dark:text-[#0D131A]"
            >
              Câu tiếp
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 divide-y divide-[#DCE3E8] border-t border-b border-[#DCE3E8] dark:divide-[#24303C] dark:border-[#24303C]">
          {filteredQuestions.map((q) => {
            const isRevealed = revealedIds.includes(q.id);
            const grade = progress.quizGrades[q.id];
            return (
              <div key={q.id} className="py-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span>
                    Câu <span className="font-mono-tabular font-semibold">{q.id}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    {q.topic}
                    {grade && (
                      <>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span
                          className={
                            grade === 'mastered'
                              ? 'font-medium text-[#1B4965] dark:text-[#7CC0E3]'
                              : 'font-medium text-[#B45309] dark:text-[#FBBF24]'
                          }
                        >
                          {grade === 'mastered' ? 'Đã nắm vững' : 'Cần ôn lại'}
                        </span>
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(q.chapterNumber)}
                    className="cursor-pointer font-medium text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
                  >
                    Chương {q.chapterNumber} →
                  </button>
                </div>

                <h3 className="font-serif-editorial mt-1.5 text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                  {q.question}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.id)}
                    className="cursor-pointer text-xs font-semibold text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
                  >
                    {isRevealed ? 'Ẩn đáp án' : 'Xem đáp án gợi ý'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetQuizGrade(q.id, 'mastered')}
                    className="cursor-pointer text-xs text-[#475569] hover:text-[#1B4965] dark:text-[#94A3B8] dark:hover:text-[#7CC0E3]"
                  >
                    Đánh dấu nắm vững
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetQuizGrade(q.id, 'review')}
                    className="cursor-pointer text-xs text-[#475569] hover:text-[#B45309] dark:text-[#94A3B8] dark:hover:text-[#FBBF24]"
                  >
                    Cần ôn lại
                  </button>
                </div>

                {isRevealed && (
                  <p className="mt-3 rounded-md bg-[#F4F7FA] px-4 py-3 text-sm leading-relaxed text-[#1E293B] dark:bg-[#15202B] dark:text-[#E6EDF3]">
                    {q.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
