import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const serverProc = spawn(process.execPath, [path.join(rootDir, 'server/server.js')], {
  cwd: rootDir,
  stdio: 'inherit',
});

const viteProc = spawn(process.execPath, [path.join(rootDir, 'node_modules/vite/bin/vite.js')], {
  cwd: rootDir,
  stdio: 'inherit',
});

function cleanup() {
  if (!serverProc.killed) serverProc.kill();
  if (!viteProc.killed) viteProc.kill();
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

serverProc.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`Backend exited with code ${code}`);
    cleanup();
  }
});

viteProc.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`Frontend exited with code ${code}`);
    cleanup();
  }
});
