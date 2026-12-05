import type { UserConfig } from '@commitlint/types';

export const COMMIT_TYPES = [
  'feat',
  'fix',
  'docs',
  'style',
  'refactor',
  'perf',
  'test',
  'build',
  'ci',
  'chore',
  'revert',
] as const;

export type CommitType = (typeof COMMIT_TYPES)[number];

export interface CommitPromptTypeOption {
  value: CommitType;
  name: string;
  emoji: string;
}

export interface CommitPromptConfig {
  messages: {
    type: string;
    scope: string;
    customScope: string;
    subject: string;
    body: string;
    breaking: string;
    footerPrefixesSelect: string;
    customFooterPrefix: string;
    footer: string;
    generatingByAI: string;
    generatedSelectByAI: string;
    confirmCommit: string;
  };
  types: CommitPromptTypeOption[];
  useEmoji: boolean;
  emojiAlign: 'left' | 'center' | 'right';
  allowCustomScopes: boolean;
  allowEmptyScopes: boolean;
  customScopesAlign: 'top' | 'bottom' | 'top-bottom' | 'bottom-top';
  customScopesAlias: string;
  emptyScopesAlias: string;
  upperCaseSubject: boolean;
  markBreakingChangeMode: boolean;
  allowBreakingChanges: CommitType[];
  breaklineNumber: number;
  breaklineChar: string;
}

export type CommitlintConfig = Omit<UserConfig, 'prompt'> & {
  prompt: CommitPromptConfig;
};

/**
 * 面向 czg / cz-git 的中文交互式提交引导配置
 * - 默认 useEmoji: false，严格遵循标准 Conventional Commits
 * - 业务项目如需开启 Emoji，可在 commitlint.config.mjs 中覆盖 prompt.useEmoji: true
 */
export const COMMIT_PROMPT: CommitPromptConfig = {
  messages: {
    type: '选择你要提交的类型 :',
    scope: '选择一个提交范围（可选）:',
    customScope: '请输入自定义的提交范围 :',
    subject: '填写简短精炼的变更描述 :\n',
    body: '填写更加详细的变更描述（可选），使用 "|" 换行 :\n',
    breaking: '列举非兼容性重大的变更（可选），使用 "|" 换行 :\n',
    footerPrefixesSelect: '选择关联 issue 前缀（可选）:',
    customFooterPrefix: '输入自定义 issue 前缀 :',
    footer: '列举关联 issue（可选），例如: #31, #34 :\n',
    generatingByAI: '正在通过 AI 生成你的提交简短描述...',
    generatedSelectByAI: '选择一个 AI 生成的简短描述:',
    confirmCommit: '是否提交或修改 commit ?',
  },
  types: [
    { value: 'feat', name: 'feat:     ✨ 新增功能 | A new feature', emoji: '✨' },
    { value: 'fix', name: 'fix:      🐛 修复缺陷 | A bug fix', emoji: '🐛' },
    { value: 'docs', name: 'docs:     📝 文档更新 | Documentation only changes', emoji: '📝' },
    {
      value: 'style',
      name: 'style:    💄 代码格式 | Changes that do not affect code meaning',
      emoji: '💄',
    },
    {
      value: 'refactor',
      name: 'refactor: ♻️  代码重构 | A code change that neither fixes a bug nor adds a feature',
      emoji: '♻️',
    },
    {
      value: 'perf',
      name: 'perf:     ⚡ 性能优化 | A code change that improves performance',
      emoji: '⚡',
    },
    {
      value: 'test',
      name: 'test:     ✅ 测试相关 | Adding missing tests or correcting existing tests',
      emoji: '✅',
    },
    {
      value: 'build',
      name: 'build:    📦️ 构建相关 | Changes that affect the build system or dependencies',
      emoji: '📦️',
    },
    {
      value: 'ci',
      name: 'ci:       🎡 持续集成 | Changes to our CI configuration files and scripts',
      emoji: '🎡',
    },
    {
      value: 'chore',
      name: 'chore:    🔨 其他修改 | Other changes that do not modify src or test files',
      emoji: '🔨',
    },
    { value: 'revert', name: 'revert:   ⏪️ 回退代码 | Reverts a previous commit', emoji: '⏪️' },
  ],
  useEmoji: false,
  emojiAlign: 'center',
  allowCustomScopes: true,
  allowEmptyScopes: true,
  customScopesAlign: 'bottom',
  customScopesAlias: 'custom',
  emptyScopesAlias: 'empty',
  upperCaseSubject: false,
  markBreakingChangeMode: false,
  allowBreakingChanges: ['feat', 'fix'],
  breaklineNumber: 100,
  breaklineChar: '|',
};

const config: CommitlintConfig = {
  parserPreset: 'conventional-changelog-conventionalcommits',
  rules: {
    'body-leading-blank': [1, 'always'],
    'body-max-line-length': [2, 'always', 100],
    'footer-leading-blank': [1, 'always'],
    'footer-max-line-length': [2, 'always', 100],
    'header-max-length': [2, 'always', 100],
    'scope-case': [2, 'always', 'lower-case'],
    'subject-case': [0],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'type-enum': [2, 'always', [...COMMIT_TYPES]],
  },
  prompt: COMMIT_PROMPT,
};

export default config;
