import prettier from '@f2e-spec-next/prettier-config';
import { init } from 'init-roll';
import { dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export type TemplateType = 'base' | 'web' | 'react' | 'vue' | 'preact';

export interface F2etestOptions {
  template?: TemplateType;
  disableLog?: boolean;
  bumpDependencies?: boolean;
}

export default async function f2etest(
  project: string,
  options: F2etestOptions = {},
): Promise<void> {
  const { template = 'base' } = options;
  const projectFullPath = isAbsolute(project) ? project : join(process.cwd(), project);
  const currentDir = dirname(fileURLToPath(import.meta.url));

  const initTemplate = (name: string) =>
    init(join(currentDir, '..', 'templates', name), projectFullPath, options, {
      disableLog: options.disableLog,
      prettier,
      bumpDependencies: options.bumpDependencies ?? true,
    });

  await initTemplate('base');

  switch (template) {
    case 'preact':
      await initTemplate('web');
      await initTemplate('preact');
      break;
    case 'react':
      await initTemplate('web');
      await initTemplate('react');
      break;
    case 'vue':
      await initTemplate('web');
      await initTemplate('vue');
      break;
    case 'web':
      await initTemplate('web');
      break;
    default:
      break;
  }
}
