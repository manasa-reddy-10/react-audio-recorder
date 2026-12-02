# LT-03 – React Audio Recorder

This repository contains the LT-03 microphone-recording implementation. It requests microphone access, records with MediaRecorder, tracks elapsed time, returns the recording as a Blob, supports playback, and releases tracks during stop/unmount.

## Structure

- src/hooks/useAudioRecorder.ts – recording lifecycle hook.
- src/hooks/useAudioRecorder.test.ts – permission, start, stop, Blob, and cleanup tests.
- src/App.tsx – recorder-only demo UI.

PCM conversion and AudioWorklet chunking belong to LT-04 and are intentionally excluded.

## Run

    npm install
    npm run dev
    npm run test:run
    npm run build

Microphone access requires HTTPS or localhost.

