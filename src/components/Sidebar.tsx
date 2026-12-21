import { useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { NAV_SECTIONS } from '../data/navigation';
import type { DocPageId } from '../data/navigation';

interface SidebarProps {
  activePage: DocPageId;
  isOpen: boolean;
  onSelectPage: (page: DocPageId) => void;
  onClose: () => void;
}

interface SidebarNavProps {
  activePage: DocPageId;
  onSelect: (page: DocPageId) => void;
  ariaLabel: string;
}

function SidebarNav({ activePage, onSelect, ariaLabel }: SidebarNavProps) {
  return (
    <nav aria-label={ariaLabel} className="space-y-6">
      {NAV_SECTIONS.map((section) => (
        <div key={section.title}>
          <h2 className="mb-2 px-3 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {section.title}
          </h2>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const isActive = item.id === activePage;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 ${
                      isActive
                        ? 'bg-primary-50 font-medium text-primary-700 dark:bg-primary-950/60 dark:text-primary-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {item.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar({ activePage, isOpen, onSelectPage, onClose }: SidebarProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleMobileSelect = (page: DocPageId) => {
    onSelectPage(page);
    onClose();
  };

  return (
    <>
      {/* Desktop fixed/sticky sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200/80 md:block dark:border-slate-800/80">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto px-4 py-6">
          <SidebarNav
            activePage={activePage}
            onSelect={onSelectPage}
            ariaLabel="Desktop documentation navigation"
          />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            data-testid="sidebar-overlay"
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
          />

          <div
            id="mobile-sidebar"
            role="dialog"
            aria-modal="true"
            aria-label="Documentation navigation"
            className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex h-16 items-center justify-between border-b border-slate-200/80 px-4 dark:border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white dark:bg-primary-500">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                  Stellar UI
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">
              <SidebarNav
                activePage={activePage}
                onSelect={handleMobileSelect}
                ariaLabel="Mobile documentation navigation"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
