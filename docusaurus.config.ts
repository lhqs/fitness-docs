import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '健身减肥完全指南',
  tagline: '科学训练与饮食系统，直达可执行的健康变化',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.fitness.ninthfeast.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'lhqs',
  projectName: 'doc-site14',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // SEO头部标签
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content: '健身,减肥,减脂,增肌,塑形,健身指南,减肥方法,科学健身,饮食计划,训练计划,女性塑形,男性增肌,HIIT,有氧运动,力量训练,营养配比,热量计算,体脂管理',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'lhqs',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'contact',
        content: 'lhqs1314@gmail.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'author',
        href: 'mailto:lhqs1314@gmail.com',
      },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: '健身减肥完全指南',
      logo: {
        alt: '健身减肥完全指南 Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'handbookSidebar',
          position: 'left',
          label: '指南',
        },
        {
          to: '/docs/ops/批量导入与发布SOP',
          label: 'SOP',
          position: 'left',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: '阅读入口',
          items: [
            {
              label: '知识体系导航',
              to: '/docs/handbook/总览·健身减肥知识体系导航',
            },
            {
              label: '批量导入与发布SOP',
              to: '/docs/ops/批量导入与发布SOP',
            },
          ],
        },
        {
          title: '关于',
          items: [
            {
              label: '作者：lhqs',
              href: 'mailto:lhqs1314@gmail.com',
            },
            {
              label: '网站地图',
              href: 'https://docs.fitness.ninthfeast.com/sitemap.xml',
            },
          ],
        },
        {
          title: '技术支持',
          items: [
            {
              label: 'Docusaurus',
              href: 'https://docusaurus.io/',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/lhqs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 健身减肥完全指南 | 作者：lhqs | 联系：lhqs1314@gmail.com`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
