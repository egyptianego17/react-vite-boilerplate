import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  // Entry points - files where exports are meant for external consumption
  entry: [
    'src/main.tsx',
    'src/app/**/*.tsx',
    'src/features/**/index.tsx',
    // Public API entry points (library pattern)
    'src/api/index.ts',
    'src/shared-hooks/index.ts',
    'src/shared-components/index.ts',
    'src/shared-components/ui/**',
    'src/shared-components/data-table/index.ts',
    'src/types/index.ts',
    'src/utils/index.ts',
    'src/store/index.ts',
    'src/app/layouts/index.ts',
    'src/app/providers/index.ts',
    'src/assets/brand-icons/index.ts',
    'src/config/constants.ts',
  ],

  // Project files to analyze
  project: ['src/**/*.{ts,tsx}'],

  // Ignore generated files and third-party code
  ignore: [
    'src/routeTree.gen.ts',
    'src/**/*.test.{ts,tsx}',
    'src/**/*.spec.{ts,tsx}',
  ],

  // Dependencies used in config files (not imported in source)
  ignoreDependencies: ['tailwindcss', 'tw-animate-css'],

  // Ignore internal-only type/interface exports
  ignoreExportsUsedInFile: {
    interface: true,
    type: true,
  },

  // Report unused exports in entry files (useful for library cleanup)
  // Set to false to ignore exports from entry files (standard for apps)
  includeEntryExports: false,
};

export default config;