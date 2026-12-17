import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: { alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@client': fileURLToPath(new URL(`./clients/${process.env.CLIENT ?? 'zefiro'}.ts`, import.meta.url)),
    } },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
