import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath, URL } from 'node:url';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  viteFinal: async (config) => ({
    ...config,
    resolve: {
      ...(config.resolve ?? {}),
      alias: {
        ...((config.resolve && (config.resolve as any).alias) || {}),
        '@': fileURLToPath(new URL('../src', import.meta.url)),
        '@app': fileURLToPath(new URL('../src/app', import.meta.url)),
        '@processes': fileURLToPath(new URL('../src/processes', import.meta.url)),
        '@pages': fileURLToPath(new URL('../src/pages', import.meta.url)),
        '@widgets': fileURLToPath(new URL('../src/widgets', import.meta.url)),
        '@features': fileURLToPath(new URL('../src/features', import.meta.url)),
        '@entities': fileURLToPath(new URL('../src/entities', import.meta.url)),
        '@shared': fileURLToPath(new URL('../src/shared', import.meta.url)),
      },
    },
  }),
};

export default config;
