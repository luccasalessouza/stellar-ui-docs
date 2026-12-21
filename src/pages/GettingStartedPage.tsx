export function GettingStartedPage() {
  return (
    <>
      <p className="not-prose mb-2 text-sm font-semibold tracking-wide text-primary-600 uppercase dark:text-primary-400">
        Setup Guide
      </p>
      <h1>Getting Started</h1>
      <p className="lead">
        Go from clone to a running local documentation portal in under two minutes. Follow the steps
        below to install dependencies, start the dev server, and customize your pages.
      </p>

      <h2>Prerequisites</h2>
      <ul>
        <li>
          <strong>Node.js 20+</strong> (LTS recommended)
        </li>
        <li>
          <strong>npm 10+</strong> (bundled with Node.js)
        </li>
      </ul>

      <h2>Installation</h2>
      <p>Clone the repository, install dependencies, and start the Vite development server:</p>
      <pre>
        <code>{`git clone https://github.com/luccasalessouza/stellar-ui-docs.git
cd stellar-ui-docs
npm install
npm run dev`}</code>
      </pre>
      <p>
        Open <code>http://localhost:5173</code> in your browser. Changes to components, pages, or
        theme tokens reload instantaneously with Vite HMR.
      </p>

      <h2>Project Structure</h2>
      <p>
        Source files are organized into focused directories so you always know where to look when
        extending the template:
      </p>
      <pre>
        <code>{`src/
├── components/   # Header and responsive Sidebar
├── contexts/     # ThemeContext with localStorage persistence
├── data/         # Sidebar navigation schema
├── layouts/      # DocLayout combining header, sidebar, and prose canvas
├── pages/        # Documentation page components
├── App.tsx       # Root application shell
└── index.css     # Tailwind CSS v4 entry point and @theme tokens`}</code>
      </pre>

      <h2>Adding a New Page</h2>
      <p>In the Lite edition, pages are clean React components registered in two places:</p>
      <ol>
        <li>
          Create a new component inside <code>src/pages/</code> (for example,{' '}
          <code>GuidesPage.tsx</code>).
        </li>
        <li>
          Add its identifier and title to <code>NAV_SECTIONS</code> in{' '}
          <code>src/data/navigation.ts</code> and render it in <code>src/App.tsx</code>.
        </li>
      </ol>
      <pre>
        <code>{`// src/data/navigation.ts
export type DocPageId = 'introduction' | 'getting-started' | 'guides';

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      { id: 'introduction', title: 'Introduction', description: 'Overview of Stellar UI.' },
      { id: 'getting-started', title: 'Getting Started', description: 'Local setup guide.' },
      { id: 'guides', title: 'Guides', description: 'Deep-dive tutorials.' },
    ],
  },
];`}</code>
      </pre>

      <h2>Available Scripts</h2>
      <p>Run these commands from the project root to verify code quality before deploying:</p>

      <table>
        <thead>
          <tr>
            <th>Command</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>npm run dev</code>
            </td>
            <td>Start the local development server with HMR</td>
          </tr>
          <tr>
            <td>
              <code>npm run build</code>
            </td>
            <td>Run TypeScript type-checking and build the production bundle</td>
          </tr>
          <tr>
            <td>
              <code>npm test -- --run</code>
            </td>
            <td>Execute the Vitest unit test suite once</td>
          </tr>
          <tr>
            <td>
              <code>npm run lint</code>
            </td>
            <td>Check TypeScript and React code with ESLint</td>
          </tr>
          <tr>
            <td>
              <code>npm run format:check</code>
            </td>
            <td>Verify code formatting against Prettier rules</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
