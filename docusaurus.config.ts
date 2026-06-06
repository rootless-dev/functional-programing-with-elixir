import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Elixir Completo',
  tagline: 'Do zero ao Phoenix em produção — programação funcional para quem vem de POO',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // URL de produção do site (GitHub Pages do projeto).
  url: 'https://rootless-dev.github.io',
  baseUrl: '/functional-programing-with-elixir/',

  organizationName: 'rootless-dev',
  projectName: 'functional-programing-with-elixir',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Curso 100% em português do Brasil.
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Sem "edite esta página" apontando para repositório externo.
        },
        // O curso não usa blog; todo o conteúdo vive em /docs.
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Elixir Completo',
      logo: {
        alt: 'Logo do curso Elixir Completo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Curso',
        },
        {
          href: 'https://hexdocs.pm/elixir/',
          label: 'Docs do Elixir',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Curso',
          items: [
            {
              label: 'Começar do zero',
              to: '/docs/introducao',
            },
          ],
        },
        {
          title: 'Comunidade Elixir',
          items: [
            {
              label: 'Elixir Forum',
              href: 'https://elixirforum.com',
            },
            {
              label: 'Elixir (site oficial)',
              href: 'https://elixir-lang.org',
            },
          ],
        },
        {
          title: 'Referências',
          items: [
            {
              label: 'HexDocs — Elixir',
              href: 'https://hexdocs.pm/elixir/',
            },
            {
              label: 'HexDocs — Phoenix',
              href: 'https://hexdocs.pm/phoenix/',
            },
          ],
        },
      ],
      copyright: `Curso "Elixir Completo" — material de estudo. Construído com Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        'elixir',
        'erlang',
        'bash',
        'sql',
        'graphql',
        'diff',
        'toml',
        'yaml',
        'docker',
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
