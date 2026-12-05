import stylelint from 'stylelint';
import { describe, expect, it } from 'vitest';
import config from '../src/index.js';

describe('@f2e-spec-next/stylelint-config', () => {
  it('规范 CSS 代码不产生告警且无未知规则错误', async () => {
    const result = await stylelint.lint({
      config,
      code: '.card {\n  color: #fff;\n  margin: 0;\n  width: calc(100% - 16px);\n}\n',
      codeFilename: 'demo.css',
    });

    const warnings = result.results[0]?.warnings ?? [];
    expect(warnings).toEqual([]);
  });

  it('能够捕获非法色值、ID 选择器与多余 0 单位', async () => {
    const result = await stylelint.lint({
      config,
      code: '#app {\n  color: #12345;\n  margin: 0px;\n}\n',
      codeFilename: 'bad.css',
    });

    const rules = (result.results[0]?.warnings ?? []).map((w) => w.rule);
    expect(rules).toContain('selector-max-id');
    expect(rules).toContain('color-no-invalid-hex');
    expect(rules).toContain('length-zero-no-unit');
  });

  it('支持 SCSS 语法与双斜杠注释规则', async () => {
    const valid = await stylelint.lint({
      config,
      code: '// 合法注释\n$primary: #fff;\n.btn {\n  color: $primary;\n}\n',
      codeFilename: 'demo.scss',
    });
    expect(valid.results[0]?.warnings ?? []).toEqual([]);

    const invalid = await stylelint.lint({
      config,
      code: '//缺少空格\n.btn {\n  color: #fff;\n}\n',
      codeFilename: 'bad.scss',
    });
    const rules = (invalid.results[0]?.warnings ?? []).map((w) => w.rule);
    expect(rules).toContain('scss/double-slash-comment-whitespace-inside');
  });

  it('支持 Less 语法与重复变量检测', async () => {
    const valid = await stylelint.lint({
      config,
      code: '@primary: #fff;\n.btn {\n  color: @primary;\n}\n',
      codeFilename: 'demo.less',
    });
    expect(valid.results[0]?.warnings ?? []).toEqual([]);

    const invalid = await stylelint.lint({
      config,
      code: '@primary: #fff;\n@primary: #000;\n.btn {\n  color: @primary;\n}\n',
      codeFilename: 'bad.less',
    });
    const rules = (invalid.results[0]?.warnings ?? []).map((w) => w.rule);
    expect(rules).toContain('less/no-duplicate-variables');
  });

  it('支持 CSS Modules 伪类与小程序 rpx 单位', async () => {
    const result = await stylelint.lint({
      config,
      code: ':global(.wrap) {\n  padding: 20rpx;\n}\n',
      codeFilename: 'module.css',
    });
    expect(result.results[0]?.warnings ?? []).toEqual([]);
  });

  it('支持 Vue 单文件组件中的 :deep()、:slotted()、v-bind() 与 SCSS', async () => {
    const validVue = [
      '<template><div class="box"><slot /></div></template>',
      '<style lang="scss" scoped>',
      '$gap: 12px;',
      '.box {',
      '  color: v-bind(themeColor);',
      '  padding: $gap;',
      '  :deep(.inner) { margin: 0; }',
      '  :slotted(span) { display: block; }',
      '}',
      '</style>',
      '',
    ].join('\n');

    const valid = await stylelint.lint({
      config,
      code: validVue,
      codeFilename: 'Card.vue',
    });
    expect(valid.results[0]?.warnings ?? []).toEqual([]);

    const badVue =
      '<template><div /></template>\n<style scoped>\n#root { color: #12345; }\n</style>\n';
    const invalid = await stylelint.lint({
      config,
      code: badVue,
      codeFilename: 'Bad.vue',
    });
    const rules = (invalid.results[0]?.warnings ?? []).map((w) => w.rule);
    expect(rules).toContain('selector-max-id');
    expect(rules).toContain('color-no-invalid-hex');
  });
});
