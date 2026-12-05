import { createRequire } from 'node:module';
import type { Config } from 'prettier';

const require = createRequire(import.meta.url);
const packagejsonPlugin = require.resolve('prettier-plugin-packagejson');

/**
 * 现代前端 Prettier 共享配置
 * @see https://prettier.io/docs/configuration
 */
const config: Config = {
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  quoteProps: 'as-needed',
  jsxSingleQuote: false,
  trailingComma: 'all',
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'always',
  endOfLine: 'lf',
  vueIndentScriptAndStyle: false,
  plugins: [packagejsonPlugin],
};

export default config;
