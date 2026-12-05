import prettier from '@f2e-spec-next/prettier-config';
import { init } from 'init-roll';
import { dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSnippetsOption, writeVsCodeSnippets } from './snippets/index.js';
import type { F2elintOptions, SnippetType, TemplateType } from './types.js';

export { parseSnippetsOption };
export type { F2elintOptions, SnippetType, TemplateType };

const NPM_PKG_NAME_RE = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/;

export function isValidPackageName(name: string): boolean {
  return NPM_PKG_NAME_RE.test(name.trim());
}

export default async function f2elint(
  project: string,
  options: F2elintOptions = {},
): Promise<void> {
  const projectFullPath = isAbsolute(project) ? project : join(process.cwd(), project);
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const template: TemplateType = options.template || 'base';
  const eslintPkg = options.eslintPkg?.trim() || '';
  const snippets = parseSnippetsOption(options.snippets);

  if (template === 'custom' && !isValidPackageName(eslintPkg)) {
    throw new Error(
      eslintPkg
        ? `无效的 npm 包名：「${eslintPkg}」，请输入合法的社区 ESLint 配置包名`
        : '当 template 为 custom 时，必须通过 eslintPkg 指定社区 ESLint 配置包名',
    );
  }

  const normalizedOptions = {
    template,
    eslintPkg,
    stylelint: Boolean(options.stylelint),
    prettier: Boolean(options.prettier),
    oxfmt: Boolean(options.oxfmt),
    commitlint: Boolean(options.commitlint),
    cz: Boolean(options.cz),
    lintStaged: Boolean(options.lintStaged),
    disableLog: options.disableLog,
    bumpDependencies: options.bumpDependencies,
  };

  const initTemplate = (name: string) =>
    init(join(currentDir, '..', 'templates', name), projectFullPath, normalizedOptions, {
      disableLog: options.disableLog,
      prettier,
      bumpDependencies: options.bumpDependencies ?? true,
    });

  await initTemplate('base');
  if (template !== 'base') {
    await initTemplate(template);
  }
  if (normalizedOptions.stylelint) {
    await initTemplate('stylelint');
  }
  if (normalizedOptions.prettier) {
    await initTemplate('prettier');
  }
  if (normalizedOptions.oxfmt) {
    await initTemplate('oxfmt');
  }
  if (normalizedOptions.lintStaged) {
    await initTemplate('lint-staged');
  }
  if (normalizedOptions.commitlint) {
    await initTemplate('commitlint');
  }
  if (normalizedOptions.cz) {
    await initTemplate('cz');
  }

  writeVsCodeSnippets(projectFullPath, snippets);
}
