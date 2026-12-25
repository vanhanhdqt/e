import {
  ALL_CHAPTERS,
  BOOK_METADATA,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  READING_SCIENCE_GUIDE,
  REFERENCES,
} from '../data/bookData';

export function FullBookPrintView() {
  return (
    <div className="print-only mx-auto max-w-[180mm] px-4 py-8 text-[#0F172A]">
      {/* Cover */}
      <div className="mb-12 border-b border-[#CBD5E1] pb-10">
        <p className="text-xs uppercase tracking-widest text-[#475569]">
          {BOOK_METADATA.editionLabel}
        </p>
        <h1 className="font-serif-editorial mt-3 text-4xl font-bold leading-tight">
          {BOOK_METADATA.title}
        </h1>
        <p className="mt-3 text-lg text-[#334155]">{BOOK_METADATA.subtitle}</p>
        <div className="mt-6 space-y-1 text-xs text-[#475569]">
          <p>
            <strong>Tài liệu tham khảo định hướng:</strong>{' '}
            {BOOK_METADATA.referenceWork}
          </p>
          <p>
            <strong>Loại tài liệu:</strong> {BOOK_METADATA.documentType}
          </p>
          <p>
            <strong>Mục tiêu:</strong> {BOOK_METADATA.goal}
          </p>
        </div>
      </div>

      {/* Table of contents */}
      <div className="mb-10">
        <h2 className="font-serif-editorial mb-4 text-2xl font-semibold">
          Mục lục
        </h2>
        <ol className="columns-2 gap-8 space-y-1 text-sm">
          {ALL_CHAPTERS.map((ch) => (
            <li key={ch.number}>
              {ch.number}. {ch.title}
            </li>
          ))}
          <li>21. Các câu hỏi tự kiểm tra</li>
          <li>22. Thuật ngữ cốt lõi</li>
          <li>23. Tài liệu tham khảo và đọc thêm</li>
        </ol>
      </div>

      {/* All 20 Chapters */}
      {ALL_CHAPTERS.map((ch) => (
        <section key={ch.number} className="print-break-before mb-10">
          <h2 className="font-serif-editorial border-b border-[#CBD5E1] pb-2 text-2xl font-bold">
            {ch.number}. {ch.title}
          </h2>
          <div className="mt-3 rounded border border-[#E2E8F0] p-3 text-xs">
            <strong>Mục tiêu học tập:</strong>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {ch.learningObjectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
            {ch.intro.map((b, i) =>
              b.type === 'paragraph' ? (
                <p key={i}>
                  {b.isBoldLead && <strong>{b.isBoldLead} </strong>}
                  {b.text}
                </p>
              ) : b.type === 'list' ? (
                <ul key={i} className="list-disc space-y-1 pl-5">
                  {b.items.map((it, j) => (
                    <li key={j}>
                      {it.lead && <strong>{it.lead}: </strong>}
                      {it.text}
                    </li>
                  ))}
                </ul>
              ) : b.type === 'note' ? (
                <p key={i} className="rounded border border-[#CBD5E1] p-2.5 text-xs">
                  <strong>{b.label}: </strong>
                  {b.text}
                </p>
              ) : null
            )}
          </div>

          {ch.sections.map((sec) => (
            <div key={sec.id} className="mt-5">
              <h3 className="font-serif-editorial text-lg font-semibold">
                {sec.heading}
              </h3>
              <div className="mt-2 space-y-2 text-sm leading-relaxed">
                {sec.blocks.map((b, i) => {
                  if (b.type === 'paragraph') {
                    return (
                      <p key={i}>
                        {b.isBoldLead && <strong>{b.isBoldLead} </strong>}
                        {b.text}
                      </p>
                    );
                  }
                  if (b.type === 'list') {
                    const Tag = b.ordered ? 'ol' : 'ul';
                    return (
                      <Tag
                        key={i}
                        className={`${
                          b.ordered ? 'list-decimal' : 'list-disc'
                        } space-y-1 pl-5`}
                      >
                        {b.items.map((it, j) => (
                          <li key={j}>
                            {it.lead && <strong>{it.lead}: </strong>}
                            {it.text}
                          </li>
                        ))}
                      </Tag>
                    );
                  }
                  if (b.type === 'table') {
                    return (
                      <table
                        key={i}
                        className="my-3 w-full border-collapse border border-[#CBD5E1] text-xs"
                      >
                        <thead>
                          <tr>
                            {b.headers.map((h) => (
                              <th
                                key={h}
                                className="border border-[#CBD5E1] px-2 py-1 text-left font-semibold"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {b.rows.map((r, ri) => (
                            <tr key={ri}>
                              {r.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className="border border-[#CBD5E1] px-2 py-1"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    );
                  }
                  if (b.type === 'note') {
                    return (
                      <p
                        key={i}
                        className="rounded border border-[#CBD5E1] p-2.5 text-xs"
                      >
                        <strong>{b.label}: </strong>
                        {b.text}
                      </p>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          ))}

          <div className="print-avoid-break mt-5 rounded border border-[#CBD5E1] p-3 text-xs leading-relaxed">
            <p className="font-semibold">{ch.trainingCase.title}</p>
            <p className="mt-1">{ch.trainingCase.scenario}</p>
            <p className="mt-1">
              <strong>Câu hỏi:</strong> {ch.trainingCase.prompt}
            </p>
            <p className="mt-1">
              <strong>Định hướng:</strong> {ch.trainingCase.guidance}
            </p>
          </div>
        </section>
      ))}

      {/* Section 21 */}
      <section className="print-break-before mb-10">
        <h2 className="font-serif-editorial border-b border-[#CBD5E1] pb-2 text-2xl font-bold">
          21. Các câu hỏi tự kiểm tra
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
          {QUIZ_QUESTIONS.map((q) => (
            <li key={q.id}>{q.question}</li>
          ))}
        </ol>
        <h3 className="font-serif-editorial mt-6 text-lg font-semibold">
          Gợi ý đáp án ngắn
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs">
          {QUIZ_QUESTIONS.map((q) => (
            <li key={q.id}>{q.answer}</li>
          ))}
        </ol>
      </section>

      {/* Section 22 */}
      <section className="print-break-before mb-10">
        <h2 className="font-serif-editorial border-b border-[#CBD5E1] pb-2 text-2xl font-bold">
          22. Thuật ngữ cốt lõi
        </h2>
        <table className="mt-3 w-full border-collapse border border-[#CBD5E1] text-xs">
          <thead>
            <tr>
              <th className="border border-[#CBD5E1] px-2 py-1 text-left">
                Thuật ngữ
              </th>
              <th className="border border-[#CBD5E1] px-2 py-1 text-left">
                Giải thích ngắn
              </th>
            </tr>
          </thead>
          <tbody>
            {GLOSSARY_TERMS.map((t) => (
              <tr key={t.id}>
                <td className="border border-[#CBD5E1] px-2 py-1 font-semibold">
                  {t.term}
                </td>
                <td className="border border-[#CBD5E1] px-2 py-1">
                  {t.shortDefinition}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Section 23 & Epilogue */}
      <section className="print-break-before">
        <h2 className="font-serif-editorial border-b border-[#CBD5E1] pb-2 text-2xl font-bold">
          23. Tài liệu tham khảo và đọc thêm
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs">
          {REFERENCES.map((r) => (
            <li key={r.id}>
              {r.citation} — {r.url}
            </li>
          ))}
        </ul>
        <h3 className="font-serif-editorial mt-6 text-lg font-semibold">
          Cách đọc tài liệu khoa học
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
          {READING_SCIENCE_GUIDE.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
        <h3 className="font-serif-editorial mt-6 text-lg font-semibold">
          Lời kết
        </h3>
        <div className="mt-2 space-y-2 text-sm leading-relaxed">
          {BOOK_METADATA.epilogue.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="mt-6 border-t border-[#CBD5E1] pt-3 text-xs">
          <strong>Lưu ý:</strong> {BOOK_METADATA.disclaimer}
        </p>
      </section>
    </div>
  );
}
