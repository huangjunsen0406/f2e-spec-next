import prettier from 'prettier';
import { describe, expect, it } from 'vitest';
import config from '../src/index.js';

describe('@f2e-spec-next/prettier-config', () => {
  it('导出符合预期的核心格式化选项', () => {
    expect(config.printWidth).toBe(100);
    expect(config.tabWidth).toBe(2);
    expect(config.singleQuote).toBe(true);
    expect(config.semi).toBe(true);
    expect(config.trailingComma).toBe('all');
    expect(config.endOfLine).toBe('lf');
    expect(config.vueIndentScriptAndStyle).toBe(false);
  });

  it('可正确格式化 TypeScript 代码', async () => {
    const input = 'const greet = (name:string)=>{return "hello " + name}\n';
    const output = await prettier.format(input, {
      ...config,
      filepath: 'demo.ts',
    });

    expect(output).toBe("const greet = (name: string) => {\n  return 'hello ' + name;\n};\n");
  });

  it('可借助 prettier-plugin-packagejson 自动排序 package.json 字段', async () => {
    const input = '{"version":"1.0.0","name":"demo"}\n';
    const output = await prettier.format(input, {
      ...config,
      filepath: 'package.json',
    });

    expect(output).toBe('{\n  "name": "demo",\n  "version": "1.0.0"\n}\n');
  });
});
