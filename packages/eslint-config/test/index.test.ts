import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';
import { base, react } from '../src/index.js';

const withVirtualProject = {
  files: ['**/*.{ts,tsx}'],
  languageOptions: {
    parserOptions: {
      projectService: {
        allowDefaultProject: ['virtual-*.ts', 'virtual-*.tsx'],
      },
    },
  },
};

describe('@f2e-spec-next/eslint-config', () => {
  it('base 预设校验 JavaScript：合法代码通过，违规代码报错', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: base,
    });

    const [valid] = await eslint.lintText('export const sum = (a, b) => a + b;\n', {
      filePath: 'virtual-valid.js',
    });
    expect(valid.errorCount).toBe(0);

    const [invalid] = await eslint.lintText('var unused = 1;\ndebugger;\n', {
      filePath: 'virtual-invalid.js',
    });
    const ruleIds = invalid.messages.map((m) => m.ruleId);
    expect(ruleIds).toContain('no-var');
    expect(ruleIds).toContain('no-unused-vars');
    expect(ruleIds).toContain('no-debugger');
  });

  it('base 预设校验 TypeScript：合法代码通过，违规代码报错', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: [...base, withVirtualProject],
    });

    const [valid] = await eslint.lintText(
      'export interface User {\n  name: string;\n}\n\nexport const greet = (u: User) => u.name;\n',
      { filePath: 'virtual-valid.ts' },
    );
    expect(valid.errorCount).toBe(0);

    const [invalid] = await eslint.lintText(
      'namespace Foo {\n  export const x = 1;\n}\nconst unused = 2;\n',
      { filePath: 'virtual-invalid.ts' },
    );
    const ruleIds = invalid.messages.map((m) => m.ruleId);
    expect(ruleIds).toContain('@typescript-eslint/no-namespace');
    expect(ruleIds).toContain('@typescript-eslint/no-unused-vars');
  });

  it('react 预设校验 TSX：合法组件通过，违规 Hooks 与 JSX 报错', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: [...react, withVirtualProject],
    });

    const [valid] = await eslint.lintText(
      'export function App() {\n  return <div className="app" />;\n}\n',
      { filePath: 'virtual-app.tsx' },
    );
    expect(valid.errorCount).toBe(0);

    const [invalid] = await eslint.lintText(
      "import { useState } from 'react';\nexport function Bad({ flag }: { flag: boolean }) {\n  if (flag) {\n    useState(0);\n  }\n  return <div hidden={true}></div>;\n}\n",
      { filePath: 'virtual-bad.tsx' },
    );
    const ruleIds = invalid.messages.map((m) => m.ruleId);
    expect(ruleIds).toContain('react-hooks/rules-of-hooks');
    expect(ruleIds).toContain('react/self-closing-comp');
    expect(ruleIds).toContain('react/jsx-boolean-value');
  });
});
