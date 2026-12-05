import { includeIgnoreFile } from '@eslint/compat';
import type { Linter } from 'eslint';
import { existsSync } from 'node:fs';
import path from 'node:path';

/** 自动读取项目根目录 .gitignore 作为默认忽略规则 */
const gitignorePath = path.join(process.cwd(), '.gitignore');
const gitignore: Linter.Config = existsSync(gitignorePath) ? includeIgnoreFile(gitignorePath) : {};

export default gitignore;
