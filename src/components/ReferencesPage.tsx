import { ExternalLink } from 'lucide-react';
import {
  BOOK_METADATA,
  READING_SCIENCE_GUIDE,
  REFERENCES,
} from '../data/bookData';

export function ReferencesPage() {
  const orientationRefs = REFERENCES.filter(
    (r) => r.group === 'Tác phẩm định hướng'
  );
  const anatomyRefs = REFERENCES.filter(
    (r) => r.group === 'Giải phẫu và sinh lý học'
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[#DCE3E8] pb-6 dark:border-[#24303C]">
        <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Phần 23 & Lời kết
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#0F172A] sm:text-4xl dark:text-[#E6EDF3]">
          Tài liệu tham khảo và đọc thêm
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Các nguồn dưới đây được chọn để người đọc kiểm chứng và đào sâu. Nội dung trong tài liệu này là phần diễn giải tổng hợp, không phải trích nguyên văn từ các nguồn.
        </p>
      </div>

      <section className="mt-8">
        <h2 className="font-serif-editorial text-xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
          Tác phẩm định hướng
        </h2>
        <div className="mt-4 divide-y divide-[#DCE3E8] border-t border-b border-[#DCE3E8] dark:divide-[#24303C] dark:border-[#24303C]">
          {orientationRefs.map((ref) => (
            <div key={ref.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#0F172A] dark:text-[#E6EDF3]">
                  {ref.citation}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {ref.note}
                </p>
              </div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
              >
                {ref.linkLabel}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif-editorial text-xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
          Giải phẫu và sinh lý học
        </h2>
        <div className="mt-4 divide-y divide-[#DCE3E8] border-t border-b border-[#DCE3E8] dark:divide-[#24303C] dark:border-[#24303C]">
          {anatomyRefs.map((ref) => (
            <div key={ref.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#0F172A] dark:text-[#E6EDF3]">
                  {ref.citation}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {ref.note}
                </p>
              </div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#1B4965] hover:underline dark:text-[#7CC0E3]"
              >
                {ref.linkLabel}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-lg border border-[#DCE3E8] bg-white p-6 dark:border-[#24303C] dark:bg-[#121A23]">
        <h2 className="font-serif-editorial text-xl font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
          Cách đọc tài liệu khoa học
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
          {READING_SCIENCE_GUIDE.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono-tabular mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                0{idx + 1}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Epilogue */}
      <section className="mt-12 border-t border-[#DCE3E8] pt-10 dark:border-[#24303C]">
        <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Lời kết
        </p>
        <div className="mt-4 space-y-4 text-base leading-[1.8] text-[#1E293B] dark:text-[#D5DFE8]">
          {BOOK_METADATA.epilogue.map((p, i) => (
            <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
              {p}
            </p>
          ))}
        </div>

        <div className="mt-8 rounded-md border border-[#CBD5E1] bg-[#F4F7FA] p-5 text-xs leading-relaxed text-[#334155] dark:border-[#24303C] dark:bg-[#15202B] dark:text-[#CBD5E1]">
          <strong className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Lưu ý an toàn:{' '}
          </strong>
          {BOOK_METADATA.disclaimer}
        </div>
      </section>
    </div>
  );
}
