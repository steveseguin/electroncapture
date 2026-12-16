'use strict';

const { execFileSync } = require('node:child_process');
const path = require('node:path');

exports.default = async function sign({ path: file }) {
  // Only the NSIS targets and their intermediate uninstaller belong here.
  const target = path.resolve(file);
  if (path.dirname(target) !== path.resolve('dist') || !/\.exe$/i.test(target)) {
    throw new Error('Unexpected installer signing target');
  }
  execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-File', process.env.WINDOWS_SIGNER, target],
    { stdio: 'inherit', windowsHide: true });
  return true;
};
