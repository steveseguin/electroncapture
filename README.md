# Electron Capture

Open a website, chat overlay or [VDO.Ninja](https://vdo.ninja/) guest in a frameless desktop window. Capture the page in OBS without tabs or an address bar.

**[Download for Windows, macOS or Linux](https://electroncapture.app/#downloads)** · [Setup guide](https://electroncapture.app/getting-started.html) · [Video walkthrough](https://youtu.be/mZ7X7WvRcRA)

## Capture a page in OBS

1. Launch Electron Capture. Right-click the window, choose **Edit URL** and paste the page address.
2. Choose **Edit Window Title** and give the window a name such as "Guest 1". Use **Resize window** to set the resolution.
3. In OBS, add a [window capture source](https://electroncapture.app/getting-started.html#obs) and select that title. Play the page and check the audio meter.

For another guest, right-click and choose **Open New Window**. Give each window a different title. To move a window, drag its top edge.

| I want to | Guide |
| --- | --- |
| Bring in a guest or a room scene | [VDO.Ninja guests](https://electroncapture.app/vdo-ninja.html) |
| Hear a guest in OBS or route each guest separately | [Audio routing](https://electroncapture.app/audio-setup.html) |
| Open the same layout for every show | [Commands and batch files](https://electroncapture.app/command-line.html) |
| Send a display or an app window to VDO.Ninja | [Screen sharing](https://electroncapture.app/screen-sharing.html) |
| Adjust video quality and delay | [WebRTC controls](https://electroncapture.app/advanced-features.html) |

<a id="links-to-downloads-below"></a>

## Downloads

Choose the [latest stable release](https://github.com/steveseguin/electroncapture/releases/latest) for Windows x64, macOS (Intel and Apple silicon) or Linux x64. The [2.23.5 prerelease](https://github.com/steveseguin/electroncapture/releases/tag/v2.23.5) also offers a Windows 11 x64 build, Windows ARM64 and more [Linux packages](#linux-version).

Install updates manually. Check [GitHub Releases](https://github.com/steveseguin/electroncapture/releases) for new versions. Open only pages you trust, especially when using **Elevate Privilege** or `--node`, which gives the page access to Node.js.

### Windows installer and portable data

In version 2.23.2 the portable EXE uses the regular Windows profile. For a profile you can move with the app, choose a portable build from 2.23.3 or later.

- Newer installers offer an unchecked, per-user option to add its install directory to `PATH`. If selected, the entry is removed during uninstall.
- Starting in 2.23.3, the portable build stores its profile, browser sessions, cache, logs, and crash reports in an `ElectronCapture-data` folder beside `elecap.exe`. Move that folder with the EXE to retain the profile.
- On its first run, the portable build can copy an existing Electron Capture profile from Windows AppData. The original profile is left unchanged.
- Portable mode in 2.23.3 and later skips registration of the `electroncapture://` protocol. Use the installer for deep links.

## Window controls

- **Pin an overlay.** Right-click, select **Always on top** and choose **Make UnClickable** to pass clicks through. Focus the window from the taskbar to restore clicks.
- **Hide the pointer.** Disable **Capture Cursor** in your OBS source when available. Use `--hidecursor` for the local page and [screen sharing controls](https://electroncapture.app/screen-sharing.html#cursor) for outgoing video.
- **Fill the window.** Try **Clean Video Output** on a page with a video player. Press Alt+Enter to toggle fullscreen on the focused window.
- **Route audio.** Right-click and choose **Change media device** then **Change audio destination**. For just one player, right-click the video or audio element and choose the option for that element.

| Global shortcut | Action |
| --- | --- |
| Ctrl+M | Toggle the microphone on a connected VDO.Ninja page |
| Ctrl+Shift+Alt+R | Reload the page |
| Ctrl+Shift+Alt+X | Toggle click-through |

On macOS use Command in place of Ctrl. When windows share a global shortcut, the most recently registered window receives it. Closing it returns the shortcut to the previous window.

## Settings and Parameters

### Command Line Examples

Run the following from the folder containing `elecap.exe` in Command Prompt. Replace `guest1` with the stream ID. Keep URLs in quotes so the shell passes the whole address, including any `&` characters.

```bat
elecap.exe --url="https://vdo.ninja/?view=guest1&scene" --title="Guest 1" --windowName=guest1 --width=1280 --height=720
```

Use the same `--windowName` to update an existing window with compatible settings. Omit it to create a separate window. For a custom page, add `--css="style.css"` or `--js="custom.js"` to load local files.

On Linux, run the executable from the extracted archive or use your AppImage path. On macOS, use the executable inside the app bundle.

```sh
./elecap -w 1280 -h 720 -u 'https://vdo.ninja/?view=guest1&scene' -t 'Guest 1'
```

[Open multiple windows from a batch file](https://electroncapture.app/command-line.html#batch) or run `elecap.exe --help` to list launch options.

| Option | Alias | Use |
| --- | --- | --- |
| `--url` | `-u` | Page to open |
| `--title` | `-t` | Title shown in OBS |
| `--windowName` | | Name for reusing a window |
| `--width`, `--height` | `-w`, `-h` | Requested size in pixels, initially 1280 by 720. Oversized windows scale to fit. |
| `--x`, `--y` | `-x`, `-y` | Position in pixels. Zero is valid. Negative values place windows left of or above the primary display. Use `-1` for automatic placement. |
| `--monitor` | `-m` | Display index starting at 0. For explicit monitor placement use 2.23.6 or later and omit X and Y. |
| `--nodpi` | | Use system scaling without automatic DPI compensation |
| `--pin` | `-p` | Keep the window on top. Use `--no-pin` to turn it off. |
| `--unclickable` | `--uc` | Pass mouse events through to the window underneath |
| `--hidecursor` | `--hc` | Hide the pointer over the page |
| `--fullscreen` | `-f` | Open fullscreen |
| `--minimized` | `--min` | Start minimized |
| `--chroma` | `--color` | Page background color in hex, such as `00ff00` |
| `--js`, `--css` | | Load local JavaScript or CSS on each page |
| `--node` | `-n` | Enable Node.js for a trusted page |
| `--savefolder` | `--sf` | [Save downloads to an existing folder](#recording-save-paths) |
| `--hwa` | `-a` | Hardware acceleration. To disable it use `--hwa=false` or `--no-hwa`. The separate `0` in `--hwa 0` leaves it enabled. |
| `--mediafoundation`, `--disablemediafoundation` | `--mf`, `--dmf` | Enable or disable Media Foundation webcam capture on Windows |
| `--multiinstance` | `--standalone` | Start a separate app process |
| `--class` | `--app-id` | Set the Linux Wayland app ID or X11 WM_CLASS. Implies `--multiinstance` on Linux. |

Use a short, stable Linux app ID for separate application groups. A custom ID may show a generic icon if it differs from the installed desktop entry.

```sh
./elecap.AppImage --class=jellyfin --title="Jellyfin" --url="http://127.0.0.1:8096"
```

### Deep linking

After running the installed app, open `electroncapture://vdo.ninja/?view=guest1` to load a view link. The [deep link builder](https://vdo.ninja/electroncapture) adds size, title and position options. See also the [VDO.Ninja automation guide](https://github.com/steveseguin/vdo.ninja/blob/quickstart/automation/cheatsheet_obsn_automation.md).

### Recording save paths

Use `--savefolder="C:\Recordings"` to save downloads from that window. Create the folder first. Without this option, URLs containing `autorecord` save to Downloads on Windows and macOS or the home directory on Linux. Other downloads use the save dialog.

### Screen sharing

On a trusted VDO.Ninja page, right-click **Elevate Privilege** and accept the reload. For a shortcut, launch with `--node`. Use `ss=1` for the first display or a distinctive window title for an application. Verify the source before adding `&autostart`.

```bat
elecap.exe --node --url="https://vdo.ninja/?ss=1"
elecap.exe --node --url="https://vdo.ninja/?ss=Discord"
```

### Audio Output

Use the [audio guide](https://electroncapture.app/audio-setup.html) to capture a window directly or send each guest to a separate virtual cable. If you hear an echo, check whether Desktop Audio is capturing the same sound.

### ASIO Audio Capture (Windows Only)

For Windows x64, install the ASIO driver for your audio interface. The asynchronous API works in the default isolated window. Check available devices from the page console.

```js
const api = window.electronApi;
const inputs = (await api.getAsioDevicesAsync()).filter(device => device.maxInputChannels > 0);
console.table(inputs);
```

If an input appears, use its index and a buffer size supported by the driver. This example opens the first channel in the default window.

```js
const device = inputs[0];
const stream = await api.createAsioStreamAsync({
  deviceIndex: device.index,
  sampleRate: device.defaultSampleRate,
  bufferSize: 512,
  inputChannels: [0],
  outputChannels: []
});
const unsubscribe = api.onAsioAudioData((id, buffers) => {
  if (id === stream.streamId) {
    // Read the first channel from buffers[0].
  }
});
await stream.start();
```

Release the device when finished so other apps can use it.

```js
await stream.stop();
await stream.close();
unsubscribe();
```

### Advanced encoder controls (optional)

Use `--gpuinfo` to inspect video acceleration. Chromium chooses an available encoder based on the GPU, driver and codec. Set process-wide options when starting the app.

| Option | Use |
| --- | --- |
| `--encmode=hardware` or `--encmode=auto` | Let Chromium choose the encoder |
| `--encmode=software` | Disable accelerated video encoding |
| `--d3d12enc` | Enable the D3D12 encoder on Windows |
| `--vaapienc` | Enable VA-API encoding on Linux, on by default |
| `--webrtcCodec` | Codec hint for cooperating pages (`auto`, `h264`, `vp9` or `av1`) |
| `--webrtcBr` | Bitrate hint in bits per second. Zero leaves the default. |
| `--ignoregpub` | Ignore Chromium's GPU blocklist |
| `--h264keytrial` | Enable the WebRTC H.264 SPS/PPS keyframe workaround |

Choose the codec and bitrate in VDO.Ninja. The launch hints and `setPreferredMode` publish preferences to page scripts. They leave active encoders unchanged.

```js
window.electronCaptureEncoder.getState();
window.electronCaptureEncoder.setPreferredMode("software");
window.electronCaptureEncoder.resetPreferredMode();
window.electronCaptureEncoder.openGpuDiagnostics();
```

### Custom Electron Build Features

The custom Windows x64 builds cap the quantizer on supported WebRTC encoders to preserve detail. Chromium uses Media Foundation when hardware encoding is available. Inspect `chrome://gpu` for acceleration support and `chrome://webrtc-internals` for stream statistics.

| Option | Alias | Use |
| --- | --- | --- |
| `--disableAdaptiveScaling` | `--noScaling` | Request fixed resolution and frame rate |
| `--lockResolution` | `--lockRes` | Keep detail while allowing frame rate to fall |
| `--lockFramerate` | `--lockFps` | Favor motion while allowing resolution to drop |
| `--hideCursorCapture` | `--noCursor` | Hide the pointer when the screen share has no explicit cursor setting |
| `--playoutDelay` | `--bufferDelay` | Receiver delay hint in seconds, from 0 to 600 |

Choose one scaling option. For resolution locking or longer delays, use the Windows 11 build. The Windows 10 fallback may reduce resolution or ignore longer delays. If playback stalls, lower the source resolution or frame rate.

Read the requested settings with `window.electronApi.getCapturePreferences()`. Verify the resulting frame rate, resolution and delay on the receiving end. See [WebRTC controls](https://electroncapture.app/advanced-features.html) for examples.

## Linux Version

Choose a package for the installed OS. Run `uname -m` to check the architecture. The [2.23.5 prerelease](https://github.com/steveseguin/electroncapture/releases/tag/v2.23.5) includes these formats.

| Your Linux system | AppImage | Debian / Ubuntu | Fedora / RPM | Portable archive |
| --- | --- | --- | --- | --- |
| Intel/AMD 64-bit | `x86_64.AppImage` | `amd64.deb` | `x86_64.rpm` | `x64.tar.gz` |
| ARM 64-bit / 64-bit Raspberry Pi OS | `arm64.AppImage` | `arm64.deb` | `aarch64.rpm` | `arm64.tar.gz` |
| ARMv7 / 32-bit Raspberry Pi OS | `armv7l.AppImage` | `armv7l.deb` (armhf) | `armv7l.rpm` | `armv7l.tar.gz` |

Use 64-bit Raspberry Pi OS where possible. Electron 43 is the [last series with ARMv7 binaries](https://www.electronjs.org/blog/electron-43-0). ARMv6 and 32-bit Intel Linux are unsupported.

For x64 Linux, choose one of the following commands. Substitute the version you downloaded.

```bash
# AppImage
chmod +x elecap-2.23.5-x86_64.AppImage
./elecap-2.23.5-x86_64.AppImage

# Debian / Ubuntu
sudo apt install ./elecap-2.23.5-amd64.deb

# Fedora
sudo dnf install ./elecap-2.23.5-x86_64.rpm

# Portable archive. Run elecap from the extracted directory.
tar -xzf elecap-2.23.5-x64.tar.gz
```

To verify a 2.23.5 download, save the release's `SHA256SUMS` file in the same folder and run `sha256sum --check --ignore-missing SHA256SUMS`.

- If FUSE is missing, use `./elecap-2.23.5-x86_64.AppImage --appimage-extract-and-run` or install the native package.
- If Ubuntu blocks Chromium user namespaces, use the DEB with its packaged sandbox. Run as your regular user.
- For Wayland compatibility issues, try `--ozone-platform=x11`. The portable archive still needs system GTK, NSS and audio libraries and a graphical session.

## Electron Builds and ARM64 Support

Source builds need Git, access to GitHub Releases, Node.js 22.12.0 or newer and npm 9 or newer. [Windows audio builds](#building-from-source-on-windows) require a newer Node.js version.

| Target | Electron runtime | Build command |
| --- | --- | --- |
| Windows 10 x64 | Custom 39.8.10-qp20 | `npm run build:win32` |
| Windows 11 x64 | Custom 43.3.0-qp20 | `npm run build:win11` |
| Windows ARM64 | Official 43.8.7 | `npm run build:win-arm64` |
| macOS universal | Official 43.8.7 | `npm run build:darwin` |
| Linux x64 | Official 43.8.7 | `npm run build:linux` |
| Linux ARM64 | Official 43.8.7 | `npm run build:arm64` |
| Linux ARMv7 | Official 43.8.7 | `npm run build:linux-armv7l` |

The Windows x64 installers replace each other. Keep the previous installer for rollback. Windows ARM64 excludes ASIO and the custom WebRTC patches. Process audio on ARM64 requires the native module built for ARM64.

The packaged runtimes are pinned separately from the npm Electron dependency. Set `CUSTOM_ELECTRON_SKIP=1` before a clean local install to use stock Electron. ZIP files supplied through `CUSTOM_ELECTRON_LOCAL_DIR` must match the configured checksums.

### Building from source on Linux

Install RPM build tools (`sudo apt install rpm` on Ubuntu) for all package formats.

```bash
git clone https://github.com/steveseguin/electroncapture
cd electroncapture
npm ci
npm run build:linux
npm run verify:linux
```

## Installing / building for the Raspberry Pi

Use the [Linux packages](#linux-version) for your OS. For a source build, follow the Linux setup and replace the x64 build and verification commands with the commands for your architecture.

| OS | Build | Verify |
| --- | --- | --- |
| 64-bit | `npm run build:arm64` | `npm run verify:linux-arm64` |
| 32-bit ARMv7 | `npm run build:linux-armv7l` | `npm run verify:linux-armv7l` |

Find the packages in `dist`. To build just an ARMv7 AppImage, use `npm run build:rpi`. For the ARMv7 DEB alone, install Ruby and its development tools, run `gem install fpm`, then `npm run build:rpideb`. For graphics problems on the Pi, launch the app with `--hwa=false`.

## Building from source on Windows

Install [Node.js](https://nodejs.org/en/download/) and npm 9 or newer. The ASIO build requires Node.js 22.22.2 or later in the 22.x series, 24.15.0 or later in the 24.x series, or version 26 or newer. Install Python and Visual Studio Build Tools with the C++ workload to build native modules.

```bat
git clone https://github.com/steveseguin/electroncapture.git
cd electroncapture
npm ci
npm start
```

Use the [build command for your Windows target](#electron-builds-and-arm64-support) to create an installer. If installation reports an unsupported Node.js version, reopen the terminal after installing a supported version and check `node --version`.

#### Native Modules (Windows)

The Windows x64 build uses `window-audio-capture` for application audio and `electron-asio` for ASIO devices. The application audio module requires access to its private repository. Run `npm run native-modules:rebuild` to rebuild both.

To run without the native audio modules, set these variables in Command Prompt before installing.

```bat
set WINDOW_AUDIO_CAPTURE_SKIP=1
set ELECTRON_ASIO_SKIP=1
npm ci
npm start
```

### Building the app from source on macOS

```sh
git clone https://github.com/steveseguin/electroncapture.git
cd electroncapture
npm ci
npm run build:darwin
```

For a signed build, set the signing and notarization variables locally before building.

```sh
export CSC_LINK=/path/to/developer-id-application-certificate.p12
export CSC_KEY_PASSWORD={certificate-export-password}
export APPLE_ID={yourApp@dev.email}
export APPLE_TEAM_ID={your-10-character-team-id}
export APPLE_APP_SPECIFIC_PASSWORD={app-specific-password-here}
npm run build:darwin
```

GitHub Actions uses the same three Apple values as `APPLE_ID`, `APPLE_TEAM_ID`, and `APPLE_APP_SPECIFIC_PASSWORD` repository secrets. Add the base64-encoded Developer ID Application certificate as `MAC_CSC_LINK` and its export password as `MAC_CSC_KEY_PASSWORD`. The release workflow maps those values to electron-builder's signing variables.

## Language support

Menus and dialogs are in English. Each website controls its own language settings.
