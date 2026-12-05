import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';
import { base, react, vue } from '../src/index.js';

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
      overrideConfig: base,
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
      overrideConfig: react,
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

  it('vue 预设校验 Vue 3 script setup：合法 SFC 通过，违规写法报错', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: vue,
    });

    const validSfc = [
      '<script setup lang="ts">',
      "import { ref } from 'vue';",
      'interface Props {',
      '  title: string;',
      '}',
      'const props = defineProps<Props>();',
      'const emit = defineEmits<{ change: [val: number] }>();',
      'const count = ref(0);',
      'const inc = () => {',
      '  count.value += 1;',
      "  emit('change', count.value);",
      '};',
      '</script>',
      '',
      '<template>',
      '  <section>',
      '    <h1>{{ props.title }}</h1>',
      '    <button type="button" @click="inc">{{ count }}</button>',
      '  </section>',
      '</template>',
      '',
    ].join('\n');

    const [valid] = await eslint.lintText(validSfc, { filePath: 'Counter.vue' });
    expect(valid.errorCount).toBe(0);
    expect(valid.warningCount).toBe(0);

    const optionsApiSfc = [
      '<script>',
      'export default {',
      '  data() {',
      '    return { count: 0 };',
      '  },',
      '};',
      '</script>',
      '<template><div>{{ count }}</div></template>',
      '',
    ].join('\n');

    const [badApi] = await eslint.lintText(optionsApiSfc, { filePath: 'Legacy.vue' });
    const badApiRules = badApi.messages.map((m) => m.ruleId);
    expect(badApiRules).toContain('vue/component-api-style');
    expect(badApiRules).toContain('vue/block-lang');

    const badSetupSfc = [
      '<script setup lang="ts">',
      "import { ref } from 'vue';",
      'const props = defineProps({ title: String });',
      'const count = ref(1);',
      'const snapshot = count.value;',
      'const empty = ref();',
      '</script>',
      '<template><div>{{ props.title }} {{ snapshot }} {{ empty }}</div></template>',
      '',
    ].join('\n');

    const [badSetup] = await eslint.lintText(badSetupSfc, { filePath: 'BadSetup.vue' });
    const badSetupRules = badSetup.messages.map((m) => m.ruleId);
    expect(badSetupRules).toContain('vue/define-props-declaration');
    expect(badSetupRules).toContain('vue/no-ref-object-reactivity-loss');
    expect(badSetupRules).toContain('vue/require-typed-ref');
  });

  it('base 预设默认允许根目录 TS 配置文件（如 vitest.config.ts）脱离 tsconfig 校验', async () => {
    const eslint = new ESLint({
      overrideConfigFile: true,
      overrideConfig: base,
    });

    const [result] = await eslint.lintText(
      'export default {\n  test: {\n    globals: true,\n  },\n};\n',
      {
        filePath: 'vitest.config.ts',
      },
    );
    expect(result.errorCount).toBe(0);
  });
});
