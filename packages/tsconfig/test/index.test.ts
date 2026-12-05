import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const pkgDir = join(import.meta.dirname, '..');

function parsePreset(filename: string) {
  const filePath = join(pkgDir, filename);
  const { config, error } = ts.readConfigFile(filePath, ts.sys.readFile);
  expect(error).toBeUndefined();

  const parsed = ts.parseJsonConfigFileContent(config, ts.sys, pkgDir, undefined, filePath);
  const realErrors = parsed.errors.filter((d) => d.code !== 18003); // 忽略当前目录无 .ts 输入文件提示
  expect(realErrors).toEqual([]);
  return parsed.options;
}

describe('@f2e-spec-next/tsconfig', () => {
  it('base.json 开启 strict 与现代 ES2022 目标', () => {
    const options = parsePreset('base.json');
    expect(options.strict).toBe(true);
    expect(options.target).toBe(ts.ScriptTarget.ES2022);
    expect(options.isolatedModules).toBe(true);
  });

  it('node.json 使用 NodeNext 模块解析并输出类型声明', () => {
    const options = parsePreset('node.json');
    expect(options.strict).toBe(true);
    expect(options.module).toBe(ts.ModuleKind.NodeNext);
    expect(options.declaration).toBe(true);
  });

  it('web.json 使用 Bundler 模块解析并开启 noEmit', () => {
    const options = parsePreset('web.json');
    expect(options.strict).toBe(true);
    expect(options.moduleResolution).toBe(ts.ModuleResolutionKind.Bundler);
    expect(options.noEmit).toBe(true);
  });

  it('react.json 继承 web.json 并开启 react-jsx', () => {
    const options = parsePreset('react.json');
    expect(options.strict).toBe(true);
    expect(options.jsx).toBe(ts.JsxEmit.ReactJSX);
  });

  it('vue.json 继承 web.json 并开启 preserve JSX 与 verbatimModuleSyntax', () => {
    const options = parsePreset('vue.json');
    expect(options.strict).toBe(true);
    expect(options.jsx).toBe(ts.JsxEmit.Preserve);
    expect(options.verbatimModuleSyntax).toBe(true);
    expect(options.moduleDetection).toBe(ts.ModuleDetectionKind.Force);
  });
});
