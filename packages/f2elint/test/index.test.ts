import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import f2elint, { isValidPackageName, parseSnippetsOption } from '../src/index.js';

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
            'eslint-plugin-prettier': '^5.0.0',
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

  it('可完整初始化 React + Stylelint + Prettier + Lint-Staged + Commitlint 并采用解耦格式化', async () => {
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
    expect(existsSync(join(tempDir, 'commitlint.config.mjs'))).toBe(true);

    const eslintConfig = readFileSync(join(tempDir, 'eslint.config.mjs'), 'utf-8');
    expect(eslintConfig).toContain("import { react } from '@f2e-spec-next/eslint-config'");
    expect(eslintConfig).toContain("import skipFormatting from 'eslint-config-prettier/flat'");

    const stylelintConfig = readFileSync(join(tempDir, 'stylelint.config.mjs'), 'utf-8');
    expect(stylelintConfig).toContain('@f2e-spec-next/stylelint-config');
    expect(stylelintConfig).not.toContain('stylelint-prettier');

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies.tslint).toBeUndefined();
    expect(pkg.devDependencies['eslint-plugin-prettier']).toBeUndefined();
    expect(pkg.devDependencies['stylelint-prettier']).toBeUndefined();
    expect(pkg.devDependencies['eslint-config-prettier']).toBeDefined();
    expect(pkg.devDependencies['@f2e-spec-next/eslint-config']).toBe('>=0.2.0 <1.0.0');
    expect(pkg.devDependencies['@f2e-spec-next/stylelint-config']).toBe('>=0.2.0 <1.0.0');
    expect(pkg.devDependencies['@f2e-spec-next/prettier-config']).toBe('>=0.2.0 <1.0.0');
    expect(pkg.devDependencies['@f2e-spec-next/commitlint-config']).toBe('>=0.2.0 <1.0.0');
    expect(pkg.scripts.lint).toContain('prettier --check .');
    expect(pkg.scripts['lint:fix']).toMatch(/eslint --fix .*&& prettier --write \./);
    expect(pkg['lint-staged']['*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}']).toEqual([
      'eslint --fix',
      'prettier --write',
    ]);

    const settings = JSON.parse(readFileSync(join(tempDir, '.vscode/settings.json'), 'utf-8'));
    expect(settings['editor.defaultFormatter']).toBe('esbenp.prettier-vscode');
  });

  it('支持 Vue 3 模板：配置 vue 预设、vue-tsc、Volar 推荐与顺序化的 .vue lint-staged', async () => {
    await f2elint(tempDir, {
      template: 'vue',
      stylelint: true,
      prettier: true,
      lintStaged: true,
      disableLog: true,
      bumpDependencies: false,
    });

    const eslintConfig = readFileSync(join(tempDir, 'eslint.config.mjs'), 'utf-8');
    expect(eslintConfig).toContain("import { vue } from '@f2e-spec-next/eslint-config'");
    expect(eslintConfig).toContain("import skipFormatting from 'eslint-config-prettier/flat'");

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.scripts.typecheck).toBe('vue-tsc --noEmit');
    expect(pkg.devDependencies['vue-tsc']).toBeDefined();
    expect(pkg.scripts.lint).toContain('**/*.{css,less,scss,vue}');
    expect(pkg['lint-staged']['*.vue']).toEqual([
      'eslint --fix',
      'stylelint --fix',
      'prettier --write',
    ]);

    const extensions = JSON.parse(readFileSync(join(tempDir, '.vscode/extensions.json'), 'utf-8'));
    expect(extensions.recommendations).toContain('Vue.volar');
  });

  it('支持 Base + Oxfmt + Stylelint（同时挂载 eslint-config-prettier/flat 避免 stylistic 冲突）', async () => {
    await f2elint(tempDir, {
      template: 'base',
      stylelint: true,
      prettier: false,
      oxfmt: true,
      disableLog: true,
      bumpDependencies: false,
    });

    expect(existsSync(join(tempDir, 'oxfmt.config.ts'))).toBe(true);
    const eslintConfig = readFileSync(join(tempDir, 'eslint.config.mjs'), 'utf-8');
    expect(eslintConfig).toContain("import skipFormatting from 'eslint-config-prettier/flat'");

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies['@f2e-spec-next/oxfmt-config']).toBeDefined();
    expect(pkg.devDependencies['eslint-config-prettier']).toBeDefined();
    expect(pkg.devDependencies.oxfmt).toBeDefined();
    expect(pkg.scripts.lint).toContain('oxfmt --check .');
    expect(pkg.scripts['lint:fix']).toMatch(/eslint --fix .*&& oxfmt --write \./);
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

  it('支持按需多选生成 .vscode/f2e-spec-next.code-snippets 快捷代码片段', async () => {
    expect(parseSnippetsOption('vue,react')).toEqual(['vue', 'react']);
    expect(() => parseSnippetsOption('angular')).toThrow('不支持的代码片段类型');

    // 未勾选时不生成文件
    await f2elint(tempDir, {
      template: 'base',
      disableLog: true,
      bumpDependencies: false,
    });
    expect(existsSync(join(tempDir, '.vscode/f2e-spec-next.code-snippets'))).toBe(false);

    // 勾选 Vue + React 时合并写入全部 8 个规范片段
    await f2elint(tempDir, {
      template: 'vue',
      snippets: ['vue', 'react'],
      disableLog: true,
      bumpDependencies: false,
    });
    const snippetsPath = join(tempDir, '.vscode/f2e-spec-next.code-snippets');
    expect(existsSync(snippetsPath)).toBe(true);

    const snippetsJson = JSON.parse(readFileSync(snippetsPath, 'utf-8'));
    expect(Object.keys(snippetsJson)).toHaveLength(8);
    expect(snippetsJson['Vue 3 Script Setup Base (CSS)'].prefix).toEqual(['vbase', 'v3']);
    expect(snippetsJson['Vue 3 Script Setup Base (CSS)'].body[0]).toBe('<script setup lang="ts">');
    expect(snippetsJson['React Functional Component'].prefix).toBe('rfc');
    expect(snippetsJson['React Custom Hook'].prefix).toBe('rhook');
  });

  it('支持可选启用 czg 交互式提交（pnpm commit）并复用 commitlint.config.mjs', async () => {
    await f2elint(tempDir, {
      template: 'base',
      commitlint: true,
      cz: true,
      disableLog: true,
      bumpDependencies: false,
    });

    const commitlintConfig = readFileSync(join(tempDir, 'commitlint.config.mjs'), 'utf-8');
    expect(commitlintConfig).toContain(
      "export { default } from '@f2e-spec-next/commitlint-config'",
    );

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.scripts.commit).toBe('czg');
    expect(pkg.devDependencies.czg).toBeDefined();
    expect(pkg.devDependencies['@f2e-spec-next/commitlint-config']).toBeDefined();
  });
});
