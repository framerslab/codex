import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.js'],
    exclude: ['tests/llm.test.js', 'node_modules/**'],
    // Run test files one at a time to allow process.cwd mocking
    // (Vitest 4+ removed poolOptions.forks.singleFork; fileParallelism: false keeps files serial)
    pool: 'forks',
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'json-summary', 'lcov'],
      reportsDirectory: './coverage',
      include: [
        'scripts/**/*.js',
        'scripts/markdown-blocks.mjs',
        'scripts/block-scoring.mjs',
        'scripts/search-index.mjs',
        'lib/**/*.js'
      ],
      exclude: [
        'node_modules/',
        'tests/',
        '.cache/',
        'dist/',
        '**/*.config.js',
        'scripts/retrigger-full-catalog.sh'
      ],
      // Thresholds for quality gates (lowered for initial setup).
      // Vitest 4+ remaps V8 coverage through the AST, so files no test imports now count all their
      // functions and branches as uncovered (Vitest 1 counted about one of each). The first Vitest 5
      // run measured functions 36.22% and branches 29.85% with every test passing, so these two
      // floors sit just under that baseline.
      thresholds: {
        lines: 25,
        functions: 35,
        branches: 28,
        statements: 25
      }
    },
    testTimeout: 30000,
    hookTimeout: 15000,
    // Retry flaky tests once
    retry: 1,
    // Sequence tests to avoid race conditions
    sequence: {
      shuffle: false
    }
  }
});

