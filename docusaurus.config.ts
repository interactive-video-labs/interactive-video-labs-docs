import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';

const config: Config = {
  title: 'Interactive Video Labs',
  tagline:
    'Cue-driven, adaptive, and branching interactive video SDKs and backend packages',
  favicon: 'img/favicon.ico',

  url: 'https://interactive-video-labs.github.io',
  baseUrl: '/',

  organizationName: 'interactive-video-labs',
  projectName: 'interactive-video-labs-docs',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'ar', 'ta'],
    localeConfigs: {
      en: {
        label: 'English',
      },
      es: {
        label: 'Español',
      },
      fr: {
        label: 'Français',
      },
      ar: {
        label: 'العربية',
        direction: 'rtl',
      },
      ta: {
        label: 'தமிழ்',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl: ({locale, docPath, version}) => {
            const sourcePath =
              locale === 'en' || version !== 'current'
                ? version === 'current'
                  ? `docs/${docPath}`
                  : `versioned_docs/version-${version}/${docPath}`
                : `i18n/${locale}/docusaurus-plugin-content-docs/current/${docPath}`;

            return `https://github.com/interactive-video-labs/interactive-video-labs-docs/tree/main/${sourcePath}`;
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    navbar: {
      title: 'Interactive Video Labs',
      logo: {
        alt: 'Interactive Video Labs Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
          dropdownActiveClassDisabled: true,
        },
        {
          href: 'https://github.com/interactive-video-labs/demo',
          label: 'Demos',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/interactive-video-labs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Overview', to: '/docs/overview' },
            { label: 'Quickstart', to: '/docs/getting-started/quickstart' },
            { label: 'Core Engine', to: '/docs/core' },
            { label: 'Framework Wrappers', to: '/docs/wrappers' },
            { label: 'Python Backend', to: '/docs/backend' },
            { label: 'CLI (ivlabs)', to: '/docs/tooling/cli' },
            { label: 'Studio & Demos', to: '/docs/tooling/studio' },
          ],
        },
        {
          title: 'npm',
          items: [
            {
              label: '@interactive-video-labs/core',
              href: 'https://www.npmjs.com/package/@interactive-video-labs/core',
            },
            {
              label: '@interactive-video-labs/react',
              href: 'https://www.npmjs.com/package/@interactive-video-labs/react',
            },
            {
              label: '@interactive-video-labs/vue',
              href: 'https://www.npmjs.com/package/@interactive-video-labs/vue',
            },
            {
              label: '@interactive-video-labs/angular',
              href: 'https://www.npmjs.com/package/@interactive-video-labs/angular',
            },
            {
              label: '@interactive-video-labs/svelte',
              href: 'https://www.npmjs.com/package/@interactive-video-labs/svelte',
            },
            {
              label: '@interactive-video-labs/cli',
              href: 'https://www.npmjs.com/package/@interactive-video-labs/cli',
            },
          ],
        },
        {
          title: 'PyPI',
          items: [
            {
              label: 'interactive-video-labs-core',
              href: 'https://pypi.org/project/interactive-video-labs-core/',
            },
            {
              label: 'interactive-video-labs-fastapi',
              href: 'https://pypi.org/project/interactive-video-labs-fastapi/',
            },
            {
              label: 'interactive-video-labs-flask',
              href: 'https://pypi.org/project/interactive-video-labs-flask/',
            },
          ],
        },
        {
          title: 'Community & Demos',
          items: [
            {
              label: 'Interactive Video Labs Demos',
              href: 'https://github.com/interactive-video-labs/demo',
            },
            {
              label: 'GitHub Organization',
              href: 'https://github.com/interactive-video-labs',
            },
            {
              label: 'Contributing',
              to: '/docs/contributing',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Interactive Video Labs.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'python', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;