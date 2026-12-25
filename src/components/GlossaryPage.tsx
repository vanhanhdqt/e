import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/bookData';
import { GlossaryCategory } from '../types/book';

interface GlossaryPageProps {
  onSelectChapter: (chapterNumber: number) => void;
}

const CATEGORIES: GlossaryCategory[] = [
  'Tất cả',
  'Cấu trúc',
  'Chức năng',
  'Di truyền',
  'Thần kinh',
  'Bệnh học',
];

export function GlossaryPage({ onSelectChapter }: GlossaryPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory>('Tất cả');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (category !== 'Tất cả' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.vietnamese.toLowerCase().includes(q) ||
        item.shortDefinition.toLowerCase().includes(q) ||
        item.extendedNote.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[#DCE3E8] pb-6 dark:border-[#24303C]">
        <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Phần 22
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="tabular-nums">{filteredTerms.length}/{GLOSSARY_TERMS.length} thuật ngữ</span>
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#0F172A] sm:text-4xl dark:text-[#E6EDF3]">
          Thuật ngữ cốt lõi
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Bảng đối chiếu song ngữ Anh – Việt kèm chú giải mở rộng và liên kết trực tiếp về chương bài học tương ứng.
        </p>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm thuật ngữ (ví dụ: Homeostasis, ATP)..."
            className="w-full rounded-md border border-[#DCE3E8] bg-white py-2 pr-9 pl-9 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B4965] focus:outline-none dark:border-[#24303C] dark:bg-[#121A23] dark:text-[#E6EDF3] dark:focus:border-[#7CC0E3]"
          />
          {query && (
            <button
              type="button"
              aria-label="Xóa từ khóa"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#64748B] hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-md border border-[#DCE3E8] bg-[#EEF2F5] p-1 dark:border-[#24303C] dark:bg-[#121A23]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  category === cat
                    ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-md border border-[#DCE3E8] bg-[#EEF2F5] p-1 dark:border-[#24303C] dark:bg-[#121A23]">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              Bảng
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'cards'
                  ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1E2B38] dark:text-[#7CC0E3]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              Thẻ
            </button>
          </div>
        </div>
      </div>

      {filteredTerms.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[#DCE3E8] bg-white px-6 py-12 text-center dark:border-[#24303C] dark:bg-[#121A23]">
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Không tìm thấy thuật ngữ phù hợp.
          </p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="mt-8 overflow-x-auto rounded-lg border border-[#DCE3E8] bg-white dark:border-[#24303C] dark:bg-[#121A23]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE3E8] bg-[#F4F6F8] dark:border-[#24303C] dark:bg-[#16202B]">
                <th className="px-4 py-3 text-xs font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                  Thuật ngữ
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                  Giải thích ngắn & chú giải
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                  Nhóm
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                  Tham chiếu
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6ECF0] dark:divide-[#202B36]">
              {filteredTerms.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#16202B]"
                >
                  <td className="px-4 py-3.5 align-top">
                    <span className="font-serif-editorial font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                      {item.term}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <p className="font-medium text-[#1E293B] dark:text-[#E2E8F0]">
                      {item.shortDefinition}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {item.extendedNote}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs text-[#475569] whitespace-nowrap dark:text-[#94A3B8]">
                    {item.category}
                  </td>
                  <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectChapter(item.chapterNumber)}
                      className="font-mono-tabular cursor-pointer text-xs font-medium text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
                    >
                      Ch. {item.chapterNumber}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#DCE3E8] bg-white p-5 dark:border-[#24303C] dark:bg-[#121A23]"
            >
              <div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {item.category}
                </p>
                <h2 className="font-serif-editorial mt-1 text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                  {item.term}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#1B4965] dark:text-[#7CC0E3]">
                  {item.shortDefinition}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {item.extendedNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectChapter(item.chapterNumber)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#1B4965] dark:text-[#94A3B8] dark:hover:text-[#7CC0E3]"
              >
                Đọc trong Chương {item.chapterNumber}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
