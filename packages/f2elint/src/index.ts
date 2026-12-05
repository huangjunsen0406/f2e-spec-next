import prettier from '@f2e-spec-next/prettier-config';
import { init } from 'init-roll';
import { dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { F2elintOptions, TemplateType } from './types.js';

export type { F2elintOptions, TemplateType };

export default async function f2elint(
  project: string,
  options: F2elintOptions = {},
): Promise<void> {
  const projectFullPath = isAbsolute(project) ? project : join(process.cwd(), project);
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const template: TemplateType = options.template || 'base';

  const normalizedOptions: Required<Omit<F2elintOptions, 'disableLog' | 'bumpDependencies'>> & {
    disableLog?: boolean;
    bumpDependencies?: boolean;
  } = {
    template,
    stylelint: Boolean(options.stylelint),
    prettier: Boolean(options.prettier),
    oxfmt: Boolean(options.oxfmt),
    commitlint: Boolean(options.commitlint),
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
}
