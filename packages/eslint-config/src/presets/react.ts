import type { Linter } from 'eslint';
import reactPlugin from 'eslint-plugin-react';
import reactConfig from '../configs/react.js';
import base from './base.js';

const react: Linter.Config[] = [
  ...base,
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
  reactConfig,
];

export default react;
