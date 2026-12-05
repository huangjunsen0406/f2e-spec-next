import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import f2elint, { isValidPackageName } from '../src/index.js';

describe('@f2e-spec-next/f2elint', () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), 'f2elint-test-'));
    writeFileSync(
      join(tempDir, 'package.json'),
      JSON.stringify(
        {
          name: 'demo-app',
          version: '1.0.0',
          devDependencies: {
            '@f2e-spec-next/eslint-config': '^0.1.0',
            tslint: '^6.0.0',
          },
        },
        null,
        2,
      ),
    );
    writeFileSync(join(tempDir, '.eslintrc.js'), 'module.exports = {};\n');
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
  });

  it('可完整初始化 React + Stylelint + Prettier + Lint-Staged + Commitlint 并清理旧配置', async () => {
    await f2elint(tempDir, {
      template: 'react',
      stylelint: true,
      prettier: true,
      lintStaged: true,
      commitlint: true,
      disableLog: true,
      bumpDependencies: false,
    });

    expect(existsSync(join(tempDir, '.eslintrc.js'))).toBe(false);
    expect(existsSync(join(tempDir, 'eslint.config.mjs'))).toBe(true);
    expect(existsSync(join(tempDir, 'stylelint.config.mjs'))).toBe(true);
    expect(existsSync(join(tempDir, '.husky/pre-commit'))).toBe(true);
    expect(existsSync(join(tempDir, '.husky/commit-msg'))).toBe(true);
    expect(existsSync(join(tempDir, '.vscode/settings.json'))).toBe(true);

    const eslintConfig = readFileSync(join(tempDir, 'eslint.config.mjs'), 'utf-8');
    expect(eslintConfig).toContain("import { react } from '@f2e-spec-next/eslint-config'");
    expect(eslintConfig).toContain('eslint-plugin-prettier/recommended');

    const stylelintConfig = readFileSync(join(tempDir, 'stylelint.config.mjs'), 'utf-8');
    expect(stylelintConfig).toContain('@f2e-spec-next/stylelint-config');
    expect(stylelintConfig).toContain('stylelint-prettier/recommended');

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies.tslint).toBeUndefined();
    expect(pkg.devDependencies['@f2e-spec-next/eslint-config']).toBeDefined();
    expect(pkg.devDependencies['@f2e-spec-next/stylelint-config']).toBeDefined();
    expect(pkg.devDependencies['@f2e-spec-next/prettier-config']).toBeDefined();
    expect(pkg.devDependencies['@f2e-spec-next/commitlint-config']).toBeDefined();
    expect(pkg.prettier).toBe('@f2e-spec-next/prettier-config');
    expect(pkg.commitlint.extends).toEqual(['@f2e-spec-next/commitlint-config']);
    expect(pkg['lint-staged']).toBeDefined();

    const settings = JSON.parse(readFileSync(join(tempDir, '.vscode/settings.json'), 'utf-8'));
    expect(settings['editor.defaultFormatter']).toBe('esbenp.prettier-vscode');
  });

  it('支持 Base + Oxfmt + Stylelint（未启用 Prettier 时不注入 stylelint-prettier）', async () => {
    await f2elint(tempDir, {
      template: 'base',
      stylelint: true,
      prettier: false,
      oxfmt: true,
      disableLog: true,
      bumpDependencies: false,
    });

    expect(existsSync(join(tempDir, 'oxfmt.config.ts'))).toBe(true);
    const stylelintConfig = readFileSync(join(tempDir, 'stylelint.config.mjs'), 'utf-8');
    expect(stylelintConfig).not.toContain('stylelint-prettier/recommended');

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies['@f2e-spec-next/oxfmt-config']).toBeDefined();
    expect(pkg.devDependencies.oxfmt).toBeDefined();
    expect(pkg.scripts['lint:fix']).toContain('oxfmt --write .');
  });

  it('支持通过包名初始化自定义社区 ESLint 预设，且不混装内置 eslint-config', async () => {
    await f2elint(tempDir, {
      template: 'custom',
      eslintPkg: '@antfu/eslint-config',
      prettier: false,
      stylelint: false,
      lintStaged: true,
      commitlint: true,
      disableLog: true,
      bumpDependencies: false,
    });

    const eslintConfig = readFileSync(join(tempDir, 'eslint.config.mjs'), 'utf-8');
    expect(eslintConfig).toContain("import customConfig from '@antfu/eslint-config'");
    expect(eslintConfig).toContain("typeof customConfig === 'function'");

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies['@antfu/eslint-config']).toBe('latest');
    expect(pkg.devDependencies['@f2e-spec-next/eslint-config']).toBeUndefined();
    expect(pkg.devDependencies.eslint).toBeDefined();

    const settings = JSON.parse(readFileSync(join(tempDir, '.vscode/settings.json'), 'utf-8'));
    expect(settings['editor.defaultFormatter']).toBeUndefined();
  });

  it('custom 模式未提供或提供非法包名时抛出明确错误', async () => {
    expect(isValidPackageName('@antfu/eslint-config')).toBe(true);
    expect(isValidPackageName('eslint-config-standard')).toBe(true);
    expect(isValidPackageName('Bad Package Name!')).toBe(false);

    await expect(
      f2elint(tempDir, {
        template: 'custom',
        disableLog: true,
        bumpDependencies: false,
      }),
    ).rejects.toThrow('必须通过 eslintPkg 指定社区 ESLint 配置包名');

    await expect(
      f2elint(tempDir, {
        template: 'custom',
        eslintPkg: 'Invalid Pkg!!',
        disableLog: true,
        bumpDependencies: false,
      }),
    ).rejects.toThrow('无效的 npm 包名');
  });
});
