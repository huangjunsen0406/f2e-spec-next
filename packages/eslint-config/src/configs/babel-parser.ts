import parser from '@babel/eslint-parser';
import type { Linter } from 'eslint';
import globals from 'globals';
import { createRequire } from 'node:module';
import gitignore from './gitignore.js';

const require = createRequire(import.meta.url);

/** 使用 Babel 解析器支持最新 JS 语法、JSX 与装饰器提案 */
const babelParser: Linter.Config = {
  name: 'f2e-spec-next/babel-parser',
  files: ['**/*.{cjs,js,jsx,mjs}'],
  languageOptions: {
    parser,
    parserOptions: {
      requireConfigFile: false,
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        globalReturn: false,
        impliedStrict: true,
        jsx: true,
      },
      babelOptions: {
        babelrc: false,
        configFile: false,
        presets: [require.resolve('@babel/preset-env'), require.resolve('@babel/preset-react')],
        plugins: [[require.resolve('@babel/plugin-proposal-decorators'), { version: '2023-11' }]],
      },
    },
    globals: {
      ...globals.node,
      ...globals.browser,
    },
  },
  ...gitignore,
};

export default babelParser;
