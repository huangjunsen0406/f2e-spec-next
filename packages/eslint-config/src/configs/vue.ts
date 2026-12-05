import type { Linter } from 'eslint';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

const vue: Linter.Config = {
  name: 'f2e-spec-next/vue',
  files: ['**/*.vue'],
  plugins: {
    '@typescript-eslint': tseslint.plugin,
  },
  languageOptions: {
    parser: vueParser,
    parserOptions: {
      parser: tseslint.parser,
      extraFileExtensions: ['.vue'],
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true,
      },
    },
    globals: {
      ...globals.browser,
      ...globals.node,
    },
  },
  rules: {
    // 将 TS 语法感知的校验接管给 typescript-eslint，避免 interface/type 误报
    'no-undef': 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'error',
      { vars: 'all', args: 'after-used', ignoreRestSiblings: true },
    ],
    'no-redeclare': 'off',
    '@typescript-eslint/no-redeclare': 'error',
    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error',

    // 强制 Vue 3 <script setup lang="ts"> 统一范式
    'vue/component-api-style': ['error', ['script-setup']],
    'vue/block-lang': ['error', { script: { lang: 'ts' } }],
    'vue/define-props-declaration': ['error', 'type-based'],
    'vue/define-emits-declaration': ['error', 'type-based'],

    // SFC 结构顺序与留白
    'vue/block-order': ['warn', { order: ['script', 'template', 'style'] }],
    'vue/define-macros-order': [
      'warn',
      {
        order: ['defineOptions', 'defineProps', 'defineEmits', 'defineSlots'],
      },
    ],
    'vue/padding-line-between-blocks': 'warn',

    // 响应式安全与运行时防呆
    'vue/no-ref-object-reactivity-loss': 'error',
    'vue/no-setup-props-reactivity-loss': 'warn',
    'vue/require-typed-ref': 'warn',
    'vue/no-unused-emit-declarations': 'warn',
    'vue/no-unused-refs': 'warn',
    'vue/no-v-html': 'warn',

    // 模板命名与简洁度
    'vue/component-name-in-template-casing': ['warn', 'PascalCase'],
    'vue/custom-event-name-casing': ['warn', 'camelCase'],
    'vue/prefer-true-attribute-shorthand': 'warn',
    'vue/no-useless-v-bind': 'warn',
    'vue/no-useless-mustaches': 'warn',

    // 降噪与排版解耦（排版统一交给 Prettier / Oxfmt）
    'vue/multi-word-component-names': 'off',
    'vue/require-default-prop': 'off',
    'vue/html-indent': 'off',
    'vue/max-attributes-per-line': 'off',
    'vue/singleline-html-element-content-newline': 'off',
    'vue/multiline-html-element-content-newline': 'off',
    'vue/html-closing-bracket-newline': 'off',
    'vue/html-self-closing': 'off',
  },
};

export default vue;
