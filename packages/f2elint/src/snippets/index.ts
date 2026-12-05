/* eslint-disable no-template-curly-in-string */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { SnippetType } from '../types.js';

export interface VsCodeSnippet {
  scope: string;
  prefix: string | string[];
  body: string[];
  description: string;
}

const VALID_SNIPPETS: readonly SnippetType[] = ['vue', 'react'];

export const VUE_SNIPPETS: Record<string, VsCodeSnippet> = {
  'Vue 3 Script Setup Base (CSS)': {
    scope: 'vue',
    prefix: ['vbase', 'v3'],
    body: [
      '<script setup lang="ts">',
      '$1',
      '</script>',
      '',
      '<template>',
      '  <div class="${2:container}">$0</div>',
      '</template>',
      '',
      '<style scoped>',
      '.${2:container} {',
      '}',
      '</style>',
    ],
    description: '[f2e-spec-next] Vue 3 <script setup lang="ts"> 基础组件（CSS）',
  },
  'Vue 3 Script Setup Base (SCSS)': {
    scope: 'vue',
    prefix: ['vbase-scss', 'v3s'],
    body: [
      '<script setup lang="ts">',
      '$1',
      '</script>',
      '',
      '<template>',
      '  <div class="${2:container}">$0</div>',
      '</template>',
      '',
      '<style lang="scss" scoped>',
      '.${2:container} {',
      '}',
      '</style>',
    ],
    description: '[f2e-spec-next] Vue 3 <script setup lang="ts"> 基础组件（SCSS）',
  },
  'Vue 3 Script Setup Props & Emits': {
    scope: 'vue',
    prefix: ['vbase-props', 'v3p'],
    body: [
      '<script setup lang="ts">',
      'interface Props {',
      '  ${1:title}: ${2:string};',
      '}',
      '',
      'const props = defineProps<Props>();',
      'const emit = defineEmits<{',
      '  ${3:change}: [value: ${4:string}];',
      '}>();',
      '</script>',
      '',
      '<template>',
      '  <div class="${5:container}">{{ props.${1:title} }}$0</div>',
      '</template>',
      '',
      '<style scoped>',
      '.${5:container} {',
      '}',
      '</style>',
    ],
    description: '[f2e-spec-next] Vue 3 带类型 Props 与 Emits 的业务组件',
  },
  'Vue 3 Script Setup defineModel': {
    scope: 'vue',
    prefix: ['vbase-model', 'v3m'],
    body: [
      '<script setup lang="ts">',
      "const modelValue = defineModel<${1:string}>({ default: ${2:''} });",
      '</script>',
      '',
      '<template>',
      '  <input v-model="modelValue" type="text" />$0',
      '</template>',
      '',
      '<style scoped></style>',
    ],
    description: '[f2e-spec-next] Vue 3.4+ defineModel 双向绑定组件',
  },
};

export const REACT_SNIPPETS: Record<string, VsCodeSnippet> = {
  'React Functional Component': {
    scope: 'typescriptreact,javascriptreact',
    prefix: 'rfc',
    body: [
      'export function ${1:${TM_FILENAME_BASE}}() {',
      '  return <div className="${2:container}">$0</div>;',
      '}',
    ],
    description: '[f2e-spec-next] 现代 React 具名函数组件',
  },
  'React Functional Component with Props': {
    scope: 'typescriptreact,javascriptreact',
    prefix: 'rfcp',
    body: [
      'export interface ${1:${TM_FILENAME_BASE}}Props {',
      '  ${2:title}: ${3:string};',
      '}',
      '',
      'export function ${1:${TM_FILENAME_BASE}}({ ${2:title} }: ${1:${TM_FILENAME_BASE}}Props) {',
      '  return <div className="${4:container}">{${2:title}}$0</div>;',
      '}',
    ],
    description: '[f2e-spec-next] 现代 React 带 Props 接口的业务组件',
  },
  'React Default Export Component': {
    scope: 'typescriptreact,javascriptreact',
    prefix: 'rfcd',
    body: [
      'export default function ${1:${TM_FILENAME_BASE}}() {',
      '  return <div className="${2:page}">$0</div>;',
      '}',
    ],
    description: '[f2e-spec-next] 现代 React 默认导出页面组件',
  },
  'React Custom Hook': {
    scope: 'typescriptreact,javascriptreact',
    prefix: 'rhook',
    body: [
      "import { useState } from 'react';",
      '',
      'export function ${1:${TM_FILENAME_BASE}}() {',
      "  const [${2:state}, set${3:State}] = useState<${4:string}>(${5:''});",
      '',
      '  return { ${2:state}, set${3:State} };$0',
      '}',
    ],
    description: '[f2e-spec-next] 自定义 React Hook 骨架',
  },
};

const SNIPPET_MAP: Record<SnippetType, Record<string, VsCodeSnippet>> = {
  vue: VUE_SNIPPETS,
  react: REACT_SNIPPETS,
};

export function parseSnippetsOption(input?: string | SnippetType[]): SnippetType[] {
  if (!input) return [];

  const rawList = Array.isArray(input)
    ? input
    : input
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

  const unique = new Set<SnippetType>();
  for (const item of rawList) {
    if (!VALID_SNIPPETS.includes(item as SnippetType)) {
      throw new Error(`不支持的代码片段类型：「${item}」，可选值为：${VALID_SNIPPETS.join(' / ')}`);
    }
    unique.add(item as SnippetType);
  }
  return [...unique];
}

export function writeVsCodeSnippets(projectPath: string, snippets: SnippetType[]): void {
  if (snippets.length === 0) return;

  const merged: Record<string, VsCodeSnippet> = {};
  for (const type of snippets) {
    Object.assign(merged, SNIPPET_MAP[type]);
  }

  const vscodeDir = join(projectPath, '.vscode');
  mkdirSync(vscodeDir, { recursive: true });
  writeFileSync(
    join(vscodeDir, 'f2e-spec-next.code-snippets'),
    `${JSON.stringify(merged, null, 2)}\n`,
    'utf-8',
  );
}
