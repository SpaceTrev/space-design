import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'theme/index': 'src/theme/index.ts',
    'components/index': 'src/components/index.ts',
    'icons/index': 'src/icons/index.ts',
    'tokens/index': 'src/tokens/index.ts',
    'animations/index': 'src/animations/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  external: ['react', 'react-dom', '@emotion/react', '@emotion/styled'],
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
});
