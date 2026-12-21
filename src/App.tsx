import { Sparkles } from 'lucide-react';

export function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3.5 py-1.5 text-sm font-medium text-primary-700 dark:bg-primary-950/60 dark:text-primary-300">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Stellar UI
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Stellar UI Documentation
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          A modern, clean React documentation portal template built with TypeScript, Vite, and
          Tailwind CSS v4.
        </p>
      </div>
    </main>
  );
}
