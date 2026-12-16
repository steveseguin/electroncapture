'use strict';

const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');

// electron-builder appends its helper from nsis-3.0.4.1.7z after archiving.
// Pin the exact helper rather than trusting arbitrary temporary executables.
function isInstallerHelper(target) {
  return path.basename(target) === 'elevate.exe' &&
    path.basename(path.dirname(target)) === 'resources' &&
    /^elevate-staging-\d+$/.test(path.basename(path.dirname(path.dirname(target)))) &&
    createHash('sha256').update(readFileSync(target)).digest('hex') ===
      '9b1fbf0c11c520ae714af8aa9af12cfd48503eedecd7398d8992ee94d1b4dc37';
}

exports.default = async function sign({ path: file }) {
  const target = path.resolve(file);
  const download = path.dirname(target) === path.resolve('dist') && /\.exe$/i.test(target);
  if (!download && !isInstallerHelper(target)) {
    throw new Error('Unexpected installer signing target');
  }
  // Stay on the hosted PowerShell version used by the parent packaging job.
  execFileSync('pwsh.exe', ['-NoProfile', '-NonInteractive', '-File', process.env.WINDOWS_SIGNER, target],
    { stdio: 'inherit', windowsHide: true });
  return true;
};
