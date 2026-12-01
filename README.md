# LT-03 React Audio Recorder

A browser-based audio recorder built with React and TypeScript. It requests microphone access, records audio with the browser MediaRecorder API, displays elapsed recording time, returns an audio Blob, and provides in-browser playback.

## Objectives

- Practice browser microphone permissions and media capture.
- Encapsulate recording behavior in a reusable React hook.
- Handle recording lifecycle, errors, timers, and microphone cleanup.
- Provide automated tests for the recorder hook.

## Implemented features

- Microphone access through `navigator.mediaDevices.getUserMedia({ audio: true })`.
- Secure-context and browser-support checks.
- Recording through `MediaRecorder`.
- Recording timer displayed as minutes and seconds.
- Audio Blob creation after stopping.
- Playback of the recorded Blob using an object URL.
- Cleanup of timers, media tracks, and object URLs.
- User-facing handling for common microphone errors.
- Hook tests covering idle state, permission success/failure, stopping, Blob creation, and track cleanup.

## Architecture

```text
React App
  └── App.tsx
        └── useAudioRecorder hook
              ├── getUserMedia
              ├── MediaRecorder
              ├── timer state
              └── cleanup/error handling
```

The application uses a single-page Vite frontend. The `useAudioRecorder` hook owns the browser media lifecycle; `App.tsx` renders controls and playback.

## Technologies

- React 19
- TypeScript
- Vite
- MediaRecorder Web API
- `getUserMedia` Web API
- Vitest
- Testing Library for React
- ESLint

## Project structure

```text
src/
├── App.tsx
├── App.css
├── index.css
├── main.tsx
└── hooks/
    ├── useAudioRecorder.ts
    └── useAudioRecorder.test.ts
public/
package.json
package-lock.json
vite.config.ts
tsconfig*.json
eslint.config.js
```

## Setup

```powershell
npm install
```

Microphone access requires HTTPS or a local development origin such as `localhost`. Browser permission must be granted when prompted.

## Run the application

```powershell
npm run dev
```

Open the local Vite URL shown in the terminal, allow microphone access, select **Record**, then **Stop**. The resulting recording is rendered with an audio player.

## Tests and checks

Run the hook tests with:

```powershell
npm run test:run
```

The repository includes tests for initial state, successful microphone permission, denied permission, stopping and Blob creation, and microphone-track cleanup.

The source project’s available check command is:

```powershell
npm run check:fast
```

During preparation, the check command could not complete because the local `node_modules` directory denied Vite/TypeScript temporary-file writes. No passing result is claimed for that run.

## Limitations

- Recording format is determined by the browser’s MediaRecorder implementation.
- No server-side upload or persistence is implemented.
- No waveform visualization or editing controls are included.
- Browser microphone behavior varies by browser and security context.
- The automated test suite mocks browser media APIs and does not replace real microphone testing.

## Future improvements

- Detect and select a supported MIME type explicitly.
- Add download/export controls.
- Add browser compatibility checks for MediaRecorder formats.
- Add end-to-end testing in a real browser with microphone permissions.
