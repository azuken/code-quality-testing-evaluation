const { spawnSync } = require('node:child_process');
const path = require('node:path');

const root = process.cwd();
const files = process.argv.slice(2).map((file) => path.resolve(file));
const backendPrefix = path.join(root, 'packages', 'backend', 'src') + path.sep;
const frontendPrefix = path.join(root, 'packages', 'frontend', 'src') + path.sep;
const backendFiles = files.filter((file) => file.startsWith(backendPrefix));
const frontendFiles = files.filter((file) => file.startsWith(frontendPrefix));

function runRelatedTests(workspace, script, options, changedFiles) {
  if (changedFiles.length === 0) {
    return;
  }

  const workspaceRoot = path.join(root, 'packages', workspace);
  const result = spawnSync(
    process.execPath,
    [script, ...options, ...changedFiles.map((file) => path.relative(workspaceRoot, file))],
    { cwd: workspaceRoot, stdio: 'inherit' }
  );

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exitCode = result.status || 1;
  }
}

runRelatedTests(
  'backend',
  path.join(root, 'packages', 'backend', 'node_modules', 'jest', 'bin', 'jest.js'),
  ['--runInBand', '--findRelatedTests'],
  backendFiles
);

runRelatedTests(
  'frontend',
  path.join(root, 'node_modules', 'react-scripts', 'scripts', 'test.js'),
  ['--watchAll=false', '--runInBand', '--findRelatedTests'],
  frontendFiles
);
