#!/usr/bin/env node

import { cancel, intro, isCancel, outro, select, spinner, text } from '@clack/prompts';
import chalk from 'chalk';
import { Command } from 'commander';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import f2etest, { type TemplateType } from './index.js';
import { runCommand } from './private/runCommand.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const packageJson = JSON.parse(readFileSync(join(currentDir, '../package.json'), 'utf-8')) as {
  version: string;
};

if (process.argv.length > 2 && !process.argv.includes('init')) {
  const program = new Command('f2etest');

  program
    .argument('[project]', '项目根目录路径', '.')
    .option('--template <template>', '测试模板类型（base / web / react / vue / preact）', 'base')
    .action(async (project: string, opts) => {
      await f2etest(project, opts);
    });

  program.helpOption('-h, --help', '显示帮助信息');
  program.version(packageJson.version, '-v, --version', '显示版本号');
  program.parse();
} else {
  (async () => {
    console.log('');
    intro(`${chalk.bold(chalk.cyan('🧪 F2E Test Next'))} ${chalk.dim(packageJson.version)}`);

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

    const template = await select<TemplateType>({
      message: '🧰 选择 Vitest 测试预设',
      options: [
        { value: 'react', label: 'React (happy-dom + @testing-library/react)' },
        { value: 'vue', label: 'Vue 3 (happy-dom + @vitejs/plugin-vue + @vue/test-utils)' },
        { value: 'web', label: 'Web DOM (happy-dom + @testing-library/dom)' },
        { value: 'preact', label: 'Preact (happy-dom + @testing-library/preact)' },
        { value: 'base', label: 'Node / Library (node 环境)' },
      ],
    });

    if (isCancel(template)) {
      cancel('👋 已取消');
      process.exit(0);
    }

    const s1 = spinner();
    s1.start('🚧 正在初始化 Vitest 测试配置');

    try {
      await f2etest(projectPath, { template, disableLog: true });
      s1.stop('✅ 测试环境配置初始化完成');
    } catch (error) {
      s1.stop('❌ 测试环境配置初始化失败');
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

    outro('🎉 Vitest 测试环境初始化完成，可执行 pnpm test 运行测试');
  })();
}
