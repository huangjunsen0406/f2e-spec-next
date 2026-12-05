import { defineConfig } from 'oxfmt';

/**
 * 现代前端 Oxfmt 共享配置，核心格式化风格与 @f2e-spec-next/prettier-config 保持一致
 */
export default defineConfig({
  arrowParens: 'always',
  bracketSameLine: false,
  bracketSpacing: true,
  embeddedLanguageFormatting: 'auto',
  endOfLine: 'lf',
  htmlWhitespaceSensitivity: 'css',
  insertFinalNewline: true,
  jsdoc: {},
  jsxSingleQuote: false,
  objectWrap: 'preserve',
  printWidth: 100,
  proseWrap: 'preserve',
  quoteProps: 'as-needed',
  semi: true,
  singleAttributePerLine: false,
  singleQuote: true,
  sortImports: {},
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: false,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
  vueIndentScriptAndStyle: false,
  ignorePatterns: [
    'build',
    'coverage',
    'dist',
    'es',
    'lib',
    'node_modules',
    'package-lock.json',
    'pnpm-lock.yaml',
    'yarn.lock',
    '*.min.js',
    '*.min.css',
  ],
  overrides: [],
});
