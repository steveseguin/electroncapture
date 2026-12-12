'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const saved = { x: 100, y: 80, width: 600, height: 400 };
const scenarios = {
  defaults: [],
  explicitSize: ['--width=1280', '--height=720'],
  shortSize: ['-w1280', '-h720'],
  explicitWidth: ['--width=1280'],
  explicitHeight: ['--height=720'],
  explicitMonitor: ['--monitor=0', '--windowName=3'],
  shortMonitor: ['-m1'],
  deepLinkSize: ['--windowName=initial'],
};
if (!process.versions.electron) {
  const directory = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'elecap-bounds-runtime-'));
  const results = [];
  for (const [name, flags] of Object.entries(scenarios)) {
    const profile = path.join(directory, name);
    fs.mkdirSync(profile);
    fs.writeFileSync(path.join(profile, 'window-bounds.json'), JSON.stringify(saved));
    const env = { ...process.env, ELECTRON_CAPTURE_USER_DATA_DIR: profile, BOUNDS_SCENARIO: name };
    delete env.ELECTRON_RUN_AS_NODE;
    const dpiFlags = name === 'shortMonitor' ? [] : ['--nodpi'];
    const result = require('node:child_process').spawnSync(process.env.VALIDATION_ELECTRON || require('electron'),
      [__filename, '--multiinstance', ...dpiFlags, '--password-store=basic', '--url=data:text/html,<body>Bounds fixture</body>', ...flags],
      { cwd: root, env, encoding: 'utf8', timeout: 30000 });
    const output = (result.stdout || '') + (result.stderr || '');
    fs.writeFileSync(path.join(profile, 'runtime.log'), output);
    const reportFile = path.join(profile, 'result.json');
    const report = fs.existsSync(reportFile) ? JSON.parse(fs.readFileSync(reportFile)) : {};
    const lifecycleError = /uncaughtException|Object has been destroyed/.test(output);
    results.push({ name, ...report, passed: result.status === 0 && report.passed === true && !lifecycleError });
    console.log(name + ': ' + (results.at(-1).passed ? 'PASS' : 'FAIL'));
  }
  fs.writeFileSync(path.join(directory, 'result.json'), JSON.stringify(results, null, 2));
  console.log('Bounds runtime artifacts: ' + directory);
  assert.ok(results.every(result => result.passed), 'Window geometry or shutdown failed');
} else {
  const { app, BrowserWindow, screen } = require('electron');
  const report = { passed: false, scenario: process.env.BOUNDS_SCENARIO };
  app.setAsDefaultProtocolClient = () => false;
  app.isDefaultProtocolClient = () => true;
  require(process.env.VALIDATION_PACKAGED_APP || '../main');
  app.whenReady().then(async () => {
    try {
      const end = Date.now() + 10000;
      let win;
      while (!(win = BrowserWindow.getAllWindows()[0]) || !win.isVisible()) {
        if (Date.now() > end) throw new Error('Timed out waiting for window');
        await new Promise(resolve => setTimeout(resolve, 25));
      }
      if (report.scenario === 'deepLinkSize') {
        const initial = win;
        app.emit('second-instance', {}, ['electroncapture://example.invalid/?w=1280&h=720'], root, {});
        while (!(win = BrowserWindow.getAllWindows().find(window => window !== initial)) || !win.isVisible()) {
          if (Date.now() > end) throw new Error('Timed out waiting for deep-link window');
          await new Promise(resolve => setTimeout(resolve, 25));
        }
        assert.equal(win.windowName, null);
        assert.equal(initial.windowName, 'initial');
      }
      report.bounds = win.getBounds();
      const displays = screen.getAllDisplays().sort((a, b) => a.id - b.id);
      const checkSize = display => {
        assert.equal(screen.getDisplayMatching(win.getBounds()).id, display.id);
        assert.deepEqual(win.getSize(), [1280, 720].map(px => Math.floor(px / display.scaleFactor)));
      };
      if (report.scenario === 'defaults') {
        assert.deepEqual(report.bounds, saved);
      } else if (report.scenario === 'explicitMonitor') {
        assert.equal(win.windowName, '3');
        checkSize(displays[0]);
        if (displays.length > 1) {
          app.emit('second-instance', {}, [], root, { ...win.args, monitor: 1, m: 1 });
          assert.equal(BrowserWindow.getAllWindows().length, 1);
          checkSize(displays[1]);
        }
      } else if (report.scenario === 'shortMonitor') {
        const display = displays[1] || displays[0];
        checkSize(display);
        assert.ok(Math.abs(win.webContents.getZoomFactor() - 1 / display.scaleFactor) < 0.001);
      } else {
        checkSize(screen.getPrimaryDisplay());
      }
      report.passed = true;
    } catch (error) { report.error = error.stack; }
    fs.writeFileSync(path.join(app.getPath('userData'), 'result.json'), JSON.stringify(report, null, 2));
    app.exit(report.passed ? 0 : 1);
  });
}
