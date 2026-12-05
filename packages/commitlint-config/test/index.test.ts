import lint from '@commitlint/lint';
import load from '@commitlint/load';
import type { UserConfig } from '@commitlint/types';
import { describe, expect, it } from 'vitest';
import config, { COMMIT_PROMPT, COMMIT_TYPES } from '../src/index.js';

describe('@f2e-spec-next/commitlint-config', () => {
  it('允许规范的中英文 Conventional Commits 提交信息', async () => {
    const loaded = await load(config as unknown as UserConfig);
    const parserOpts = loaded.parserPreset?.parserOpts;

    const zhResult = await lint(
      'feat(eslint-config): 新增 ESLint 9 Flat Config 预设',
      loaded.rules,
      { parserOpts },
    );
    expect(zhResult.valid).toBe(true);

    const enResult = await lint('fix(cli): resolve template merge conflict', loaded.rules, {
      parserOpts,
    });
    expect(enResult.valid).toBe(true);
  });

  it('拒绝非法 type 或缺少描述的提交信息', async () => {
    const loaded = await load(config as unknown as UserConfig);
    const parserOpts = loaded.parserPreset?.parserOpts;

    const badType = await lint('unknown(cli): 非法类型', loaded.rules, { parserOpts });
    expect(badType.valid).toBe(false);

    const emptySubject = await lint('feat:', loaded.rules, { parserOpts });
    expect(emptySubject.valid).toBe(false);
  });

  it('内置 czg / cz-git 中文交互式 prompt 配置且与 COMMIT_TYPES 对齐', () => {
    expect(config.prompt).toBe(COMMIT_PROMPT);
    expect(config.prompt.useEmoji).toBe(false);
    expect(config.prompt.types.map((item) => item.value)).toEqual([...COMMIT_TYPES]);
    expect(config.prompt.messages.type).toContain('选择');
  });
});
