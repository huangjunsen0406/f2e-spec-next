import lint from '@commitlint/lint';
import load from '@commitlint/load';
import { describe, expect, it } from 'vitest';
import config from '../src/index.js';

describe('@f2e-spec-next/commitlint-config', () => {
  it('允许规范的中英文 Conventional Commits 提交信息', async () => {
    const loaded = await load(config);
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
    const loaded = await load(config);
    const parserOpts = loaded.parserPreset?.parserOpts;

    const badType = await lint('unknown(cli): 非法类型', loaded.rules, { parserOpts });
    expect(badType.valid).toBe(false);

    const emptySubject = await lint('feat:', loaded.rules, { parserOpts });
    expect(emptySubject.valid).toBe(false);
  });
});
