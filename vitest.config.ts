import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { playwright } from '@vitest/browser-playwright';
import { chromium } from 'playwright';
import { defineConfig } from 'vitest/config';

// 本地没装 Playwright 浏览器时（如 macOS 上还没跑过 npx playwright install），
// 自动回退到系统已安装的 Chrome，保证 `npm run test` 开箱可用；
// CI 等已安装 Playwright Chromium 的环境不受影响。
const localChromePath =
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const useLocalChrome =
  process.platform === 'darwin' &&
  existsSync(localChromePath) &&
  !existsSync(chromium.executablePath());

export default defineConfig({
  // esbuild's dep pre-bundling can't load the native fsevents.node addon on macOS
  optimizeDeps: {
    exclude: ['fsevents'],
  },
  plugins: [
    {
      name: 'vitest-md-raw-loader',
      transform(code, id) {
        if (!id.endsWith('.md')) {
          return null;
        }
        return {
          code: `export default ${JSON.stringify(String(code))};`,
          map: null,
        };
      },
    },
  ],
  resolve: {
    alias: {
      '@': join(__dirname, 'src'),
      '@root': join(__dirname),
      '@@': join(__dirname, 'src', '.umi'),
    },
  },
  test: {
    browser: {
      enabled: true,
      provider: playwright(
        useLocalChrome ? { launchOptions: { channel: 'chrome' } } : undefined,
      ),
      headless: true,
      instances: [{ browser: 'chromium' }],
    },
    globals: true,
    setupFiles: ['./tests/setupTests.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', 'dist', '.umi'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/.umi/**',
        'src/.umi-test/**',
        'src/.umi-production/**',
        'src/services/ant-design-pro/**',
        'src/**/*.d.ts',
        'src/**/index.style.ts',
      ],
    },
    // 团队约定：测试只用于临时验证，验证完就删，仓库里没有常驻用例。
    // 因此空跑不算失败；CI 不再跑覆盖率任务，避免出现「没测也绿」的假信号。
    passWithNoTests: true,
    testTimeout: 15000,
  },
});
