import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import f2etest from '../src/index.js';

describe('@f2e-spec-next/f2etest', () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), 'f2etest-test-'));
    writeFileSync(
      join(tempDir, 'package.json'),
      JSON.stringify(
        {
          name: 'demo-test-app',
          version: '1.0.0',
          devDependencies: {
            jest: '^29.0.0',
          },
        },
        null,
        2,
      ),
    );
    writeFileSync(join(tempDir, 'jest.config.js'), 'module.exports = {};\n');
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
  });

  it('base 模板生成 node 环境 vitest.config.ts 并清理旧 Jest 配置', async () => {
    await f2etest(tempDir, { template: 'base', disableLog: true, bumpDependencies: false });

    expect(existsSync(join(tempDir, 'jest.config.js'))).toBe(false);
    expect(existsSync(join(tempDir, 'vitest.config.ts'))).toBe(true);

    const vitestConfig = readFileSync(join(tempDir, 'vitest.config.ts'), 'utf-8');
    expect(vitestConfig).toContain("environment: 'node'");

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies.jest).toBeUndefined();
    expect(pkg.devDependencies.vitest).toBeDefined();
    expect(pkg.scripts.test).toBe('vitest run');
  });

  it('react 模板生成 happy-dom 环境并合并 Testing Library 依赖', async () => {
    await f2etest(tempDir, { template: 'react', disableLog: true, bumpDependencies: false });

    const vitestConfig = readFileSync(join(tempDir, 'vitest.config.ts'), 'utf-8');
    expect(vitestConfig).toContain("environment: 'happy-dom'");

    const pkg = JSON.parse(readFileSync(join(tempDir, 'package.json'), 'utf-8'));
    expect(pkg.devDependencies['happy-dom']).toBeDefined();
    expect(pkg.devDependencies['@testing-library/dom']).toBeDefined();
    expect(pkg.devDependencies['@testing-library/react']).toBeDefined();
  });
});
