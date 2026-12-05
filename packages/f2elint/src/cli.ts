#!/usr/bin/env node

import {
  cancel,
  confirm,
  intro,
  isCancel,
  multiselect,
  outro,
  select,
  spinner,
  text,
} from '@clack/prompts';
import chalk from 'chalk';
import { Command } from 'commander';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import f2elint, { isValidPackageName, parseSnippetsOption } from './index.js';
import { runCommand } from './private/runCommand.js';
import type { SnippetType, TemplateType } from './types.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const packageJson = JSON.parse(readFileSync(join(currentDir, '../package.json'), 'utf-8')) as {
  version: string;
};

if (process.argv.length > 2 && !process.argv.includes('init')) {
  const program = new Command('f2elint');

  program
    .argument('[project]', '项目根目录路径', '.')
    .option('--template <template>', '预设模板类型（base / react / vue / custom）', 'react')
    .option('--eslint-pkg <pkg>', '自定义社区 ESLint 配置包名（配合 --template custom 使用）')
    .option('--snippets <list>', '写入 .vscode 快捷代码片段（如 vue、react 或 vue,react）')
    .option('--stylelint', '启用 Stylelint 17 样式检查', false)
    .option('--prettier', '启用 Prettier 3 代码格式化', false)
    .option('--oxfmt', '启用 Oxfmt 高性能代码格式化', false)
    .option('--lint-staged', '启用 Husky + lint-staged 提交卡点', false)
    .option('--commitlint', '启用 Commitlint 提交信息检查', false)
    .option('--cz', '启用 czg 交互式提交（pnpm commit）', false)
    .action(async (project: string, opts) => {
      await f2elint(project, {
        ...opts,
        snippets: parseSnippetsOption(opts.snippets as string | undefined),
      });
    });

  program.helpOption('-h, --help', '显示帮助信息');
  program.version(packageJson.version, '-v, --version', '显示版本号');
  program.parse();
} else {
  (async () => {
    console.log('');
    intro(`${chalk.bold(chalk.cyan('🚀 F2E Spec Next'))} ${chalk.dim(packageJson.version)}`);

    const project = await text({
      message: '📁 选择项目根目录',
      initialValue: process.cwd(),
      validate: (value) => {
        if (!value || value.length === 0) {
          return '根目录路径必填！';
        }
        return undefined;
      },
    });

    if (isCancel(project)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    const projectPath = resolve(project || '.');
    const isGitRoot = existsSync(join(projectPath, '.git'));

    const template = await select<TemplateType>({
      message: '🧰 选择 ESLint 规范预设',
      options: [
        { value: 'react', label: 'React + TypeScript（@f2e-spec-next/eslint-config）' },
        { value: 'vue', label: 'Vue 3 <script setup lang="ts">（@f2e-spec-next/eslint-config）' },
        { value: 'base', label: 'Base JS / TS（@f2e-spec-next/eslint-config）' },
        { value: 'custom', label: '自定义社区包（手动输入任意 npm 包名）' },
      ],
    });

    if (isCancel(template)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    let eslintPkg: string | undefined;
    if (template === 'custom') {
      const customInput = await text({
        message: '📦 请输入社区 ESLint 配置包名（例如 @antfu/eslint-config）',
        placeholder: '@antfu/eslint-config',
        validate: (value) => {
          if (!value || !value.trim()) {
            return '配置包名不能为空！';
          }
          if (!isValidPackageName(value)) {
            return '请输入合法的 npm 包名（例如 @antfu/eslint-config）';
          }
          return undefined;
        },
      });

      if (isCancel(customInput)) {
        cancel('👋 已取消');
        process.exit(0);
      }
      eslintPkg = customInput.trim();
    }

    const stylelint = await confirm({
      message: '💅 启用 Stylelint 17 样式检查？',
    });

    if (isCancel(stylelint)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    const formatterMessage =
      template === 'custom'
        ? '✨ 选择代码格式化工具（若所选社区包自带格式化，建议选「暂不启用」）'
        : '✨ 选择代码格式化工具';

    const formatter = await select<'prettier' | 'oxfmt' | 'none'>({
      message: formatterMessage,
      options:
        template === 'custom'
          ? [
              { value: 'none', label: '暂不启用（避免与社区包内置格式化冲突）' },
              { value: 'prettier', label: 'Prettier 3（生态最完善）' },
              { value: 'oxfmt', label: 'Oxfmt（Oxc Rust 高性能格式化）' },
            ]
          : [
              { value: 'prettier', label: 'Prettier 3（生态最完善）' },
              { value: 'oxfmt', label: 'Oxfmt（Oxc Rust 高性能格式化）' },
              { value: 'none', label: '暂不启用' },
            ],
    });

    if (isCancel(formatter)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    const defaultSnippets: SnippetType[] = [];
    if (template === 'vue' || template === 'react') {
      defaultSnippets.push(template);
    }

    const snippets = await multiselect<SnippetType>({
      message: '🧩 选择要写入 .vscode 的快捷代码片段（空格勾选/取消，回车确认）',
      options: [
        {
          value: 'vue',
          label: 'Vue 3 (<script setup lang="ts">)',
          hint: 'vbase / vbase-scss / vbase-props / vbase-model',
        },
        {
          value: 'react',
          label: 'React + TypeScript',
          hint: 'rfc / rfcp / rfcd / rhook',
        },
      ],
      initialValues: defaultSnippets,
      required: false,
    });

    if (isCancel(snippets)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    let lintStaged = false;
    let commitlint = false;
    let cz = false;

    if (isGitRoot) {
      const enableLintStaged = await confirm({
        message: '👮 启用 Husky + Lint-Staged 提交前检查？',
      });

      if (isCancel(enableLintStaged)) {
        cancel('👋 已取消');
        process.exit(0);
      }
      lintStaged = enableLintStaged;

      const enableCommitlint = await confirm({
        message: '📝 启用 Commitlint 提交信息检查？',
      });

      if (isCancel(enableCommitlint)) {
        cancel('👋 已取消');
        process.exit(0);
      }
      commitlint = enableCommitlint;

      if (commitlint) {
        const enableCz = await confirm({
          message: '💬 启用 czg 交互式提交（pnpm commit）？',
          initialValue: false,
        });

        if (isCancel(enableCz)) {
          cancel('👋 已取消');
          process.exit(0);
        }
        cz = enableCz;
      }
    }

    const s1 = spinner();
    s1.start('🚧 正在生成并合并项目规范配置');

    try {
      await f2elint(projectPath, {
        template,
        eslintPkg,
        snippets,
        stylelint,
        prettier: formatter === 'prettier',
        oxfmt: formatter === 'oxfmt',
        lintStaged,
        commitlint,
        cz,
        disableLog: true,
      });
      s1.stop('✅ 规范配置初始化完成');
    } catch (error) {
      s1.stop('❌ 规范配置初始化失败');
      console.error(error);
      process.exit(1);
    }

    const npmCommand = await select<string>({
      message: '📦 选择包管理器安装依赖',
      options: [
        { value: 'pnpm i', label: 'pnpm' },
        { value: 'npm i', label: 'npm' },
        { value: 'yarn', label: 'yarn' },
        { value: '', label: '跳过安装' },
      ],
    });

    if (isCancel(npmCommand)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    if (npmCommand) {
      const s2 = spinner();
      s2.start(`🚧 正在执行 ${npmCommand}`);
      try {
        await runCommand(projectPath, npmCommand);
        s2.stop('✅ 依赖安装成功');
      } catch (error) {
        s2.stop('❌ 依赖安装失败，请手动执行安装命令');
        console.error(error);
        process.exit(1);
      }
    }

    outro('🎉 规范初始化完成，建议安装推荐的 VS Code 插件并重启编辑器');
  })();
}
