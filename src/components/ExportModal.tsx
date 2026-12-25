import { useState } from 'react';
import { Download, FileJson, Printer, RotateCcw, X } from 'lucide-react';
import { generateBookMarkdown } from '../data/bookData';
import { StudyProgress } from '../types/book';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  progress: StudyProgress;
  onResetProgress: () => void;
}

export function ExportModal({
  open,
  onClose,
  progress,
  onResetProgress,
}: ExportModalProps) {
  const [includeNotes, setIncludeNotes] = useState(true);
  const [includeExtras, setIncludeExtras] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  if (!open) return null;

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadMarkdown = () => {
    const md = generateBookMarkdown(includeNotes, includeExtras, progress);
    downloadFile(
      md,
      'cam_nang_chuyen_sau_co_the_nguoi.md',
      'text/markdown;charset=utf-8'
    );
    setStatusMessage('Đã tải xuống bản Markdown đầy đủ (.md).');
  };

  const handleDownloadNotesJson = () => {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        completedChapters: progress.completedChapters,
        bookmarkedChapters: progress.bookmarkedChapters,
        notesByChapter: progress.notesByChapter,
        quizGrades: progress.quizGrades,
      },
      null,
      2
    );
    downloadFile(
      payload,
      'tien_do_va_ghi_chu_co_the_nguoi.json',
      'application/json;charset=utf-8'
    );
    setStatusMessage('Đã tải xuống tệp sao lưu tiến độ và ghi chú (.json).');
  };

  const handlePrint = () => {
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleReset = () => {
    onResetProgress();
    setConfirmReset(false);
    setStatusMessage('Đã đặt lại toàn bộ tiến độ học tập trên thiết bị này.');
  };

  const noteCount = Object.values(progress.notesByChapter).filter(
    (v) => v.trim().length > 0
  ).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] p-6 shadow-xl dark:border-[#24303C] dark:bg-[#121A23]">
        <div className="flex items-start justify-between gap-4 border-b border-[#E6ECF0] pb-4 dark:border-[#202B36]">
          <div>
            <h2
              id="export-modal-title"
              className="font-serif-editorial text-xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]"
            >
              Xuất sách & quản lý dữ liệu học tập
            </h2>
            <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Tải bản thảo đầy đủ 23 phần hoặc in thành giáo trình PDF.
            </p>
          </div>
          <button
            type="button"
            aria-label="Đóng hộp thoại"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#64748B] hover:bg-[#F4F6F8] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#1B2836] dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]">
            <input
              type="checkbox"
              checked={includeExtras}
              onChange={(e) => setIncludeExtras(e.target.checked)}
              className="mt-1 accent-[#1B4965]"
            />
            <span>
              Bao gồm mục tiêu học tập, tình huống đào tạo và điểm cốt lõi ở cuối mỗi chương
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]">
            <input
              type="checkbox"
              checked={includeNotes}
              onChange={(e) => setIncludeNotes(e.target.checked)}
              className="mt-1 accent-[#1B4965]"
            />
            <span>
              Đính kèm ghi chú cá nhân của bạn ({noteCount} chương có ghi chú)
            </span>
          </label>
        </div>

        <div className="mt-6 grid gap-2.5">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1B4965] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143A52] dark:bg-[#7CC0E3] dark:text-[#0D131A] dark:hover:bg-[#9FD0EA]"
          >
            <Download className="h-4 w-4" />
            Tải xuống toàn bộ sách (.md)
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[#DCE3E8] bg-[#F7F9FB] px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#EEF3F6] dark:border-[#24303C] dark:bg-[#17212B] dark:text-[#E6EDF3] dark:hover:bg-[#1E2B38]"
          >
            <Printer className="h-4 w-4" />
            In toàn bộ giáo trình / Lưu PDF
          </button>

          <button
            type="button"
            onClick={handleDownloadNotesJson}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[#DCE3E8] bg-white px-4 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F7F9FB] dark:border-[#24303C] dark:bg-[#121A23] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
          >
            <FileJson className="h-4 w-4" />
            Sao lưu tiến độ & ghi chú (.json)
          </button>
        </div>

        {statusMessage && (
          <p className="mt-4 rounded-md bg-[#EEF3F6] px-3 py-2 text-xs text-[#1B4965] dark:bg-[#1B2836] dark:text-[#7CC0E3]">
            {statusMessage}
          </p>
        )}

        <div className="mt-6 border-t border-[#E6ECF0] pt-4 dark:border-[#202B36]">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#B91C1C] dark:text-[#94A3B8] dark:hover:text-[#F87171]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại tiến độ học tập
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#B91C1C] dark:text-[#F87171]">
                Xóa đánh dấu đã đọc, điểm tự kiểm tra và ghi chú?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer rounded border border-[#DCE3E8] px-2.5 py-1 text-[#334155] dark:border-[#24303C] dark:text-[#CBD5E1]"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded bg-[#B91C1C] px-2.5 py-1 font-medium text-white hover:bg-[#991B1B]"
                >
                  Xác nhận xóa
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
