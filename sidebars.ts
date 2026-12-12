import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Overview',
      link: { type: 'doc', id: 'overview/overview' },
      items: [
        'overview/architecture',
        'overview/tech-stack',
      ],
    },
    'getting-started/quickstart',
    'core/index',
    'wrappers/index',
    'backend/index',
    'contributing/index',
  ],
};

export default sidebars;