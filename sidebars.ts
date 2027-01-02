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
    {
      type: 'category',
      label: 'CLI & Studio',
      items: [
        'tooling/cli',
        'tooling/studio',
      ],
    },
    {
      type: 'category',
      label: 'Contributing',
      link: { type: 'doc', id: 'contributing/index' },
      items: [
        'contributing/versioning',
      ],
    },
  ],
};

export default sidebars;
