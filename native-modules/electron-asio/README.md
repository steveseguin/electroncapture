# electron-asio

Native ASIO audio support for Electron (Windows only).

Uses PortAudio with ASIO backend for low-latency professional audio I/O.

## Requirements

- Windows 10 or 11 on x64
- Node.js 22.22.2 or later in the 22.x series, 24.15.0 or later in the 24.x series, or 26 or newer
- Python 3.x (for node-gyp)
- Visual Studio Build Tools 2019+ with C++ workload
- ASIO drivers (ASIO4ALL, manufacturer drivers, etc.)

## Building

```bash
cd native-modules/electron-asio
npm ci
```

This compiles the addon with node-gyp and writes `build/Release/electron_asio.node`. To build it with the app, follow the [Windows build instructions](../../README.md#building-from-source-on-windows).

## Dependencies

- **PortAudio** - Audio I/O library with ASIO support
  - Header: `deps/portaudio/include/portaudio.h`
  - Library: `deps/portaudio/lib/portaudio_x64.lib`
  - Runtime: `deps/portaudio/lib/portaudio_x64.dll`

## API

### Module functions

```javascript
// Run from native-modules/electron-asio.
const asio = require('./lib/index');

// Initialize PortAudio
asio.initialize();

// Check if ASIO is available
if (asio.isAvailable()) {
    console.log('ASIO devices:', asio.getDevices());
}

// Create a stream
const stream = asio.createStream({
    deviceIndex: 0,      // Device index or -1 for default
    sampleRate: 48000,
    bufferSize: 256,
    inputChannels: [0, 1],  // Capture channels 0 and 1
});

// Set callback for audio data
stream.setProcessCallback((inputBuffers, outputBuffers) => {
    // inputBuffers is array of Float32Array (one per channel)
    console.log('Received', inputBuffers[0].length, 'samples');
});

// Start streaming
stream.start();

// Later: stop and cleanup
stream.stop();
stream.close();
asio.terminate();
```

### AsioStream Properties

- `isRunning` - Boolean, true if stream is active
- `inputLatency` - Input latency in milliseconds
- `outputLatency` - Output latency in milliseconds
- `sampleRate` - Sample rate in Hz
- `bufferSize` - Buffer size in frames
- `inputChannelCount` - Number of input channels
- `outputChannelCount` - Number of output channels
- `stats` - Object with `callbackCount`, `inputUnderflows`, `outputUnderflows`, `cpuLoad`

## License

MIT - Uses PortAudio (MIT license)

Note: ASIO is a trademark of Steinberg Media Technologies GmbH.
