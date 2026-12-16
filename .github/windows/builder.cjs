'use strict';

const variant = process.env.WINDOWS_VARIANT;
const variants = {
  win32: () => require('../../package.json').build,
  win11: () => require('../../electron-builder.win11.js'),
  'win-arm64': () => require('../../electron-builder.win-arm64.js'),
};
if (!Object.hasOwn(variants, variant)) throw new Error('Unexpected Windows variant');
const config = structuredClone(variants[variant]());
if (!process.env.WINDOWS_SIGNER) delete config.afterAllArtifactBuild;
// Preserve icon editing in the unsigned job. The signer handles the app
// explicitly, then electron-builder calls the hook for its NSIS targets.
config.win.signtoolOptions = {
  publisherName: 'Steve Seguin',
  signingHashAlgorithms: ['sha256'],
  ...(process.env.WINDOWS_SIGNER && { sign: require.resolve('./sign.cjs') }),
};
config.forceCodeSigning = Boolean(process.env.WINDOWS_SIGNER);
module.exports = config;
