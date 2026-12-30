import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import mermaid from 'astro-mermaid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sidebarPath = path.join(__dirname, 'src', 'generated', 'sidebar.json');
const generatedSidebar = fs.existsSync(sidebarPath)
  ? JSON.parse(fs.readFileSync(sidebarPath, 'utf8'))
  : [];

export default defineConfig({
  site: 'https://fkhrl-docs.github.io',
  base: '/learning-ai',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    starlight({
      title: {
        en: 'Learning AI',
        id: 'Learning AI',
      },
      description:
        'A structured, beginner-friendly bilingual curriculum starting from Python Fundamentals toward future AI engineering phases.',
      logo: {
        src: './src/assets/logo.svg',
        alt: 'Learning AI logo',
      },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        id: {
          label: 'Bahasa Indonesia',
          lang: 'id',
        },
      },
      social: {
        github: 'https://github.com/fkhrl-docs/learning-ai',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Header: './src/components/overrides/Header.astro',
      },
      sidebar: generatedSidebar,
      pagination: true,
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
    }),
    react(),
    mermaid({
      autoTheme: true,
    }),
  ],
});
