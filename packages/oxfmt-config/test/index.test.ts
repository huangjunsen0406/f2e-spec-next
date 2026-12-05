import { describe, expect, it } from 'vitest';
import config from '../src/index.js';

describe('@f2e-spec-next/oxfmt-config', () => {
  it('导出与 Prettier 风格对齐的核心 Oxfmt 配置项', () => {
    expect(config.printWidth).toBe(100);
    expect(config.tabWidth).toBe(2);
    expect(config.singleQuote).toBe(true);
    expect(config.semi).toBe(true);
    expect(config.trailingComma).toBe('all');
    expect(config.endOfLine).toBe('lf');
    expect(config.sortImports).toBeDefined();
    expect(config.sortPackageJson).toEqual({ sortScripts: true });
  });

  it('包含常见构建产物与锁文件忽略规则', () => {
    expect(config.ignorePatterns).toEqual(
      expect.arrayContaining(['dist', 'node_modules', 'pnpm-lock.yaml', '*.min.js']),
    );
  });
});
