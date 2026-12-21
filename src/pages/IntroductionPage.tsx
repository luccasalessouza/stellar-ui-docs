import { Info } from 'lucide-react';

export function IntroductionPage() {
  return (
    <>
      <p className="not-prose mb-2 text-sm font-semibold tracking-wide text-primary-600 uppercase dark:text-primary-400">
        Overview
      </p>
      <h1>Introduction to Stellar UI</h1>
      <p className="lead">
        Stellar UI is a clean, lightweight React documentation portal template engineered with
        TypeScript, Vite, and Tailwind CSS v4. It gives product teams and indie makers an instant,
        accessible foundation for technical docs.
      </p>

      <h2>Why Stellar UI?</h2>
      <p>
        Documentation is often the first touchpoint developers have with your product. Stellar UI
        focuses on readability, fast load times, and effortless customization without forcing a
        heavy static-site framework.
      </p>
      <ul>
        <li>
          <strong>Zero-flash Dark Mode:</strong> Respects <code>prefers-color-scheme</code>,
          persists user preference in <code>localStorage</code>, and applies the theme before first
          paint.
        </li>
        <li>
          <strong>CSS-First Theming:</strong> Rebrand the entire portal by editing a single set of{' '}
          <code>@theme</code> design tokens in <code>src/index.css</code>.
        </li>
        <li>
          <strong>Responsive &amp; Accessible:</strong> Fixed desktop sidebar, keyboard-friendly
          mobile slide-over drawer (with <code>Escape</code> dismissal), and semantic ARIA
          landmarks.
        </li>
        <li>
          <strong>Strict TypeScript &amp; Tested:</strong> Configured with strict compiler checks,
          ESLint, Prettier, and Vitest out of the box.
        </li>
      </ul>

      <div className="not-prose my-8 flex gap-3.5 rounded-xl border border-primary-200/80 bg-primary-50/70 p-4 text-sm leading-relaxed text-slate-700 dark:border-primary-900/70 dark:bg-primary-950/40 dark:text-slate-300">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-primary-600 dark:text-primary-400"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            Built for rapid customization
          </p>
          <p className="mt-1">
            Every layout primitive is small, modular, and self-contained. Drop in your own brand
            palette, swap the navigation entries, and deploy to Vercel, Netlify, or Cloudflare Pages
            in minutes.
          </p>
        </div>
      </div>

      <h2>Technology Stack</h2>
      <p>
        Stellar UI Lite uses modern, zero-legacy tooling so <code>npm install</code> runs cleanly
        with no peer-dependency overrides.
      </p>

      <table>
        <thead>
          <tr>
            <th>Layer</th>
            <th>Technology</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>UI Library</td>
            <td>React 19 + TypeScript</td>
            <td>Strictly typed, modular component architecture</td>
          </tr>
          <tr>
            <td>Bundler</td>
            <td>Vite</td>
            <td>Instant HMR in development and optimized production builds</td>
          </tr>
          <tr>
            <td>Styling</td>
            <td>Tailwind CSS v4 + Typography</td>
            <td>CSS-first design tokens and refined prose styling</td>
          </tr>
          <tr>
            <td>Icons</td>
            <td>Lucide React</td>
            <td>Consistent, crisp SVG icon set</td>
          </tr>
          <tr>
            <td>Quality</td>
            <td>Vitest + ESLint + Prettier</td>
            <td>Unit tests, static checks, and consistent formatting</td>
          </tr>
        </tbody>
      </table>

      <h2>Rebranding in Seconds</h2>
      <p>
        Update the primary color scale in <code>src/index.css</code> to match your product identity.
        Every accent, active navigation state, and link updates automatically across both light and
        dark themes:
      </p>
      <pre>
        <code>{`@theme {
  --color-primary-500: #6366f1;
  --color-primary-600: #4f46e5;
  --color-primary-700: #4338ca;
}`}</code>
      </pre>
    </>
  );
}
