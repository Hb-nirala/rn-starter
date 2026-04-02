const path = require('path');
const fs = require('fs');
const {spawn} = require('child_process');

const rootDir = path.join(__dirname, '..');
const gradleUserHome = path.join(rootDir, '.gradle-home');

const rnBin = path.join(
  rootDir,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'react-native.cmd' : 'react-native',
);

if (!fs.existsSync(rnBin)) {
  // eslint-disable-next-line no-console
  console.error(
    [
      'Missing `node_modules`.',
      'Fix: run `npm install` in the project root, then retry.',
    ].join('\n'),
  );
  process.exit(1);
}

const env = {...process.env, GRADLE_USER_HOME: gradleUserHome};

const child = spawn(rnBin, ['run-android'], {
  stdio: 'inherit',
  env,
});

child.on('exit', code => process.exit(code ?? 1));

