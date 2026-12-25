import { BOOK_METADATA, BOOK_MODULES, HERO_COVER_IMAGE } from './bookModules';
import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import {
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  READING_SCIENCE_GUIDE,
  REFERENCES,
} from './referenceData';
import { Chapter, ContentBlock, StudyProgress } from '../types/book';

export {
  BOOK_METADATA,
  BOOK_MODULES,
  HERO_COVER_IMAGE,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  READING_SCIENCE_GUIDE,
  REFERENCES,
};

export const ALL_CHAPTERS: Chapter[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export function getChapterByNumber(chapterNumber: number): Chapter | undefined {
  return ALL_CHAPTERS.find((c) => c.number === chapterNumber);
}

export function getModuleById(moduleId: string) {
  return BOOK_MODULES.find((m) => m.id === moduleId);
}

function renderBlockToMarkdown(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.isBoldLead ? `**${block.isBoldLead}** ${block.text}` : block.text;
    case 'list':
      return block.items
        .map((item, idx) => {
          const prefix = block.ordered ? `${idx + 1}.` : '-';
          return item.lead ? `${prefix} **${item.lead}:** ${item.text}` : `${prefix} ${item.text}`;
        })
        .join('\n');
    case 'table': {
      const header = `| ${block.headers.join(' | ')} |`;
      const sep = `|${block.headers.map(() => '---').join('|')}|`;
      const rows = block.rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
      return `${header}\n${sep}\n${rows}`;
    }
    case 'note':
      return `**${block.label}:** ${block.text}`;
    case 'diagram':
      return `*[Sơ đồ tương tác: ${block.caption}]*`;
    default:
      return '';
  }
}

export function generateBookMarkdown(
  includeNotes: boolean,
  includeTrainingExtras: boolean,
  progress?: StudyProgress
): string {
  const lines: string[] = [
    `# ${BOOK_METADATA.title.toUpperCase()}`,
    `## ${BOOK_METADATA.subtitle}`,
    '',
    `**Tài liệu tham khảo định hướng:** ${BOOK_METADATA.referenceWork}`,
    `**Loại tài liệu:** ${BOOK_METADATA.documentType}`,
    `**Mục tiêu:** ${BOOK_METADATA.goal}`,
    '',
    '---',
    '',
    '## Mục lục',
    '',
    ...ALL_CHAPTERS.map((ch) => `${ch.number}. ${ch.title}`),
    '21. Các câu hỏi tự kiểm tra',
    '22. Thuật ngữ cốt lõi',
    '23. Tài liệu tham khảo và đọc thêm',
    '',
    '---',
    '',
  ];

  for (const ch of ALL_CHAPTERS) {
    lines.push(`# ${ch.number}. ${ch.title}`, '');

    if (includeTrainingExtras) {
      lines.push('**Mục tiêu học tập:**');
      ch.learningObjectives.forEach((obj) => lines.push(`- ${obj}`));
      lines.push('');
    }

    for (const block of ch.intro) {
      lines.push(renderBlockToMarkdown(block), '');
    }

    for (const sec of ch.sections) {
      lines.push(`## ${sec.heading}`, '');
      for (const block of sec.blocks) {
        lines.push(renderBlockToMarkdown(block), '');
      }
    }

    if (includeTrainingExtras) {
      lines.push(
        `### Tình huống đào tạo: ${ch.trainingCase.title}`,
        '',
        ch.trainingCase.scenario,
        '',
        `**Câu hỏi thực hành:** ${ch.trainingCase.prompt}`,
        '',
        `**Định hướng phân tích:** ${ch.trainingCase.guidance}`,
        '',
        `**Điểm cốt lõi cần nhớ:** ${ch.keyTakeaway}`,
        ''
      );
    }

    if (includeNotes && progress?.notesByChapter[ch.number]?.trim()) {
      lines.push(
        '### Ghi chú cá nhân',
        '',
        progress.notesByChapter[ch.number].trim(),
        ''
      );
    }

    lines.push('---', '');
  }

  lines.push('# 21. Các câu hỏi tự kiểm tra', '');
  QUIZ_QUESTIONS.forEach((q) => lines.push(`${q.id}. ${q.question}`));
  lines.push('', '## Gợi ý đáp án ngắn', '');
  QUIZ_QUESTIONS.forEach((q) => lines.push(`${q.id}. ${q.answer}`));
  lines.push('', '---', '', '# 22. Thuật ngữ cốt lõi', '', '| Thuật ngữ | Giải thích ngắn |', '|---|---|');
  GLOSSARY_TERMS.forEach((t) => lines.push(`| ${t.term} | ${t.shortDefinition} |`));
  lines.push('', '---', '', '# 23. Tài liệu tham khảo và đọc thêm', '');
  REFERENCES.forEach((ref) => lines.push(`- ${ref.citation} (${ref.note}: ${ref.url})`));
  lines.push('', '## Cách đọc tài liệu khoa học', '');
  READING_SCIENCE_GUIDE.forEach((g) => lines.push(`- ${g}`));
  lines.push('', '---', '', '## Lời kết', '');
  BOOK_METADATA.epilogue.forEach((p) => lines.push(p, ''));
  lines.push(`> ${BOOK_METADATA.disclaimer}`, '');

  return lines.join('\n');
}
