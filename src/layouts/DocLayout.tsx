import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { ALL_NAV_ITEMS } from '../data/navigation';
import type { DocPageId } from '../data/navigation';

interface DocLayoutProps {
  activePage: DocPageId;
  onSelectPage: (page: DocPageId) => void;
  children: ReactNode;
}

export function DocLayout({ activePage, onSelectPage, children }: DocLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleOpenSidebar = useCallback(() => {
    setIsSidebarOpen(true);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const handleSelectPage = useCallback(
    (page: DocPageId) => {
      onSelectPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onSelectPage]
  );

  const handleSelectHome = useCallback(() => {
    handleSelectPage('introduction');
  }, [handleSelectPage]);

  const currentIndex = ALL_NAV_ITEMS.findIndex((item) => item.id === activePage);
  const previousPage = currentIndex > 0 ? ALL_NAV_ITEMS[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < ALL_NAV_ITEMS.length - 1
      ? ALL_NAV_ITEMS[currentIndex + 1]
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        isSidebarOpen={isSidebarOpen}
        onOpenSidebar={handleOpenSidebar}
        onSelectHome={handleSelectHome}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <Sidebar
          activePage={activePage}
          isOpen={isSidebarOpen}
          onSelectPage={handleSelectPage}
          onClose={handleCloseSidebar}
        />

        <main className="min-w-0 flex-1 px-4 py-10 sm:px-6 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-3xl">
            <article className="prose prose-slate max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-a:font-medium prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-primary-400 prose-pre:rounded-xl prose-pre:border prose-pre:border-slate-800 prose-pre:bg-slate-900 prose-pre:text-slate-100 dark:prose-pre:bg-slate-900/90">
              {children}
            </article>

            {(previousPage || nextPage) && (
              <nav
                aria-label="Page pagination"
                className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800"
              >
                <div>
                  {previousPage && (
                    <button
                      type="button"
                      onClick={() => handleSelectPage(previousPage.id)}
                      className="group flex w-full flex-col items-start rounded-xl border border-slate-200 p-4 text-left transition-colors hover:border-primary-300 hover:bg-primary-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 dark:border-slate-800 dark:hover:border-primary-800 dark:hover:bg-primary-950/30"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Previous
                      </span>
                      <span className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-primary-600 dark:text-slate-100 dark:group-hover:text-primary-400">
                        {previousPage.title}
                      </span>
                    </button>
                  )}
                </div>

                <div>
                  {nextPage && (
                    <button
                      type="button"
                      onClick={() => handleSelectPage(nextPage.id)}
                      className="group flex w-full flex-col items-end rounded-xl border border-slate-200 p-4 text-right transition-colors hover:border-primary-300 hover:bg-primary-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 dark:border-slate-800 dark:hover:border-primary-800 dark:hover:bg-primary-950/30"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        Next
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="mt-1 text-sm font-semibold text-slate-900 group-hover:text-primary-600 dark:text-slate-100 dark:group-hover:text-primary-400">
                        {nextPage.title}
                      </span>
                    </button>
                  )}
                </div>
              </nav>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
