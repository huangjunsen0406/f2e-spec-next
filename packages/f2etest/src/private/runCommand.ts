import { spawn } from 'node:child_process';

export async function runCommand(projectPath: string, command: string): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const child = spawn(command, {
      cwd: projectPath,
      shell: true,
      stdio: 'inherit',
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`命令 "${command}" 退出异常（code: ${code ?? 'unknown'}）`));
      }
    });

    child.on('error', reject);
  });
}
