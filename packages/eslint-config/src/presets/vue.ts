import type { Linter } from 'eslint';
import vuePlugin from 'eslint-plugin-vue';
import vueConfig from '../configs/vue.js';
import base from './base.js';

const vue: Linter.Config[] = [...base, ...vuePlugin.configs['flat/recommended'], vueConfig];

export default vue;
