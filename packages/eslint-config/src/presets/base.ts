import js from '@eslint/js';
import stylisticPlugin from '@stylistic/eslint-plugin';
import type { Linter } from 'eslint';
import babelParser from '../configs/babel-parser.js';
import bestPractices from '../configs/best-practices.js';
import es6 from '../configs/es6.js';
import gitignore from '../configs/gitignore.js';
import possibleErrors from '../configs/possible-errors.js';
import stylistic from '../configs/stylistic.js';
import typescript from '../configs/typescript.js';
import variables from '../configs/variables.js';

const base: Linter.Config[] = [
  gitignore,
  js.configs.recommended,
  bestPractices,
  possibleErrors,
  stylisticPlugin.configs['disable-legacy'],
  stylistic,
  es6,
  variables,
  babelParser,
  ...typescript,
];

export default base;
