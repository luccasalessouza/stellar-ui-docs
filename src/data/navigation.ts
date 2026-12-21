export type DocPageId = 'introduction' | 'getting-started';

export interface NavItem {
  id: DocPageId;
  title: string;
  description: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      {
        id: 'introduction',
        title: 'Introduction',
        description: 'Overview of Stellar UI, architecture, and core capabilities.',
      },
      {
        id: 'getting-started',
        title: 'Getting Started',
        description: 'Install, run locally, and customize Stellar UI for your project.',
      },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = NAV_SECTIONS.flatMap((section) => section.items);
