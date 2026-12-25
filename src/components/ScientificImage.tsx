import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ScientificImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function ScientificImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
}: ScientificImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative overflow-hidden rounded-lg border border-[#DCE3E8] bg-[#F4F6F7] dark:border-[#24303C] dark:bg-[#EAEFF2] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 dark:brightness-95"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EEF3F6] to-[#E2E9EE] p-6 text-center text-[#334155]">
            <BookOpen className="h-7 w-7 text-[#1B4965]" aria-hidden="true" />
            <span className="max-w-xs text-xs leading-relaxed text-[#475569]">
              {alt}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#64748B] italic dark:text-[#94A3B8]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
