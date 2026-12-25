import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewRoute } from '../types/book';

interface TopBarProps {
  activeView: ViewRoute;
  onNavigate: (view: ViewRoute) => void;
  onOpenExport: () => void;
}

const NAV_ITEMS: Array<{ id: ViewRoute; label: string }> = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'toc', label: 'Mục lục' },
  { id: 'reader', label: 'Đọc sách' },
  { id: 'quiz', label: 'Tự kiểm tra' },
  { id: 'glossary', label: 'Thuật ngữ' },
];

export function TopBar({ activeView, onNavigate, onOpenExport }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: ViewRoute) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#DCE3E8] bg-[#F7F9FB]/95 backdrop-blur-sm dark:border-[#24303C] dark:bg-[#0D131A]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="font-serif-editorial cursor-pointer text-lg font-semibold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:text-[#1B4965] dark:text-[#E6EDF3] dark:hover:text-[#7CC0E3]"
        >
          Cẩm nang Cơ thể
        </button>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.id ||
              (item.id === 'toc' && activeView === 'references');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'border-[#1B4965] text-[#0F172A] dark:border-[#7CC0E3] dark:text-[#FFFFFF]'
                    : 'border-transparent text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:border-[#475569] dark:hover:text-[#E6EDF3]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="hidden cursor-pointer rounded-md bg-[#1B4965] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#143A52] sm:inline-flex dark:bg-[#7CC0E3] dark:text-[#0D131A] dark:hover:bg-[#9FD0EA]"
          >
            Xuất tài liệu
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#DCE3E8] text-[#334155] transition-colors hover:bg-[#EDF1F4] md:hidden dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DCE3E8] bg-[#FFFFFF] px-4 py-3 md:hidden dark:border-[#24303C] dark:bg-[#121A23]">
          <nav className="flex flex-col gap-1" aria-label="Điều hướng di động">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] cursor-pointer items-center rounded-md px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEF3F6] text-[#1B4965] dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                      : 'text-[#334155] hover:bg-[#F4F6F8] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenExport();
              }}
              className="mt-2 flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#1B4965] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#143A52] dark:bg-[#7CC0E3] dark:text-[#0D131A]"
            >
              Xuất tài liệu
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
