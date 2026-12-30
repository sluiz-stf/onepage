import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    include: ['apps/web/**/*.test.ts*'],
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./test.setup.ts'],
    maxWorkers: 2,
  },
});
