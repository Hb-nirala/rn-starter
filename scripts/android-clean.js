const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

function rmrf(relativePath) {
  const targetPath = path.join(rootDir, relativePath);
  try {
    fs.rmSync(targetPath, {recursive: true, force: true});
    // eslint-disable-next-line no-console
    console.log(`Removed: ${relativePath}`);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn(`Skip remove ${relativePath}: ${error?.message ?? error}`);
  }
}

// Clean native build outputs that commonly cause Ninja/Prefab issues.
rmrf('.gradle-home');
rmrf('android/.gradle');
rmrf('android/.cxx');
rmrf('android/app/.cxx');
rmrf('android/build');
rmrf('android/app/build');

