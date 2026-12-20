import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';

rmSync('.next', { recursive: true, force: true });

if (!existsSync('../../packages/shared/dist/index.js')) {
  execFileSync('npm', ['--prefix', '../..', '--workspace=@gov-portal/shared', 'run', 'build'], {
    stdio: 'inherit',
  });
}
