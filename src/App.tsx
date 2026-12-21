import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import type { DocPageId } from './data/navigation';
import { DocLayout } from './layouts/DocLayout';
import { GettingStartedPage } from './pages/GettingStartedPage';
import { IntroductionPage } from './pages/IntroductionPage';

function DocsApp() {
  const [activePage, setActivePage] = useState<DocPageId>('introduction');

  return (
    <DocLayout activePage={activePage} onSelectPage={setActivePage}>
      {activePage === 'introduction' ? <IntroductionPage /> : <GettingStartedPage />}
    </DocLayout>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <DocsApp />
    </ThemeProvider>
  );
}
