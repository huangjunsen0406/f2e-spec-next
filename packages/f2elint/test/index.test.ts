import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import f2elint from '../src/index.js';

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
});
