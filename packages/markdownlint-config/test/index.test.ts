import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { lint } from 'markdownlint/sync';
import { describe, expect, it } from 'vitest';

const configPath = join(import.meta.dirname, '..', 'index.json');
const config = JSON.parse(readFileSync(configPath, 'utf-8'));

describe('@f2e-spec-next/markdownlint-config', () => {
  it('规范的 Markdown 文档可通过校验', () => {
    const content = [
      '# Title',
      '',
      '- 使用 TypeScript 和 Node.js 构建',
      '- 支持 ESLint 与 Prettier',
      '',
      '```ts',
      'export const ok = true;',
      '```',
      '',
    ].join('\n');

    const result = lint({
      strings: { 'valid.md': content },
      config,
    });

    expect(result['valid.md']).toEqual([]);
  });

  it('能够检测列表符号风格错误、缺少代码块语言与专有名词拼写错误', () => {
    const content = [
      '# Title',
      '',
      '* 使用 javascript 编写',
      '',
      '```',
      'const a = 1;',
      '```',
      '',
    ].join('\n');

    const result = lint({
      strings: { 'invalid.md': content },
      config,
    });

    const ruleNames = result['invalid.md'].flatMap((item) => item.ruleNames);
    expect(ruleNames).toContain('ul-style');
    expect(ruleNames).toContain('fenced-code-language');
    expect(ruleNames).toContain('proper-names');
  });
});
