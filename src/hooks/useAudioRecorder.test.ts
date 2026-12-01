
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useAudioRecorder from './useAudioRecorder'

class MockMediaRecorder {
  state: RecordingState = 'inactive'
  mimeType = 'audio/webm'

  ondataavailable: ((event: BlobEvent) => void) | null = null

  private stopListeners: Array<() => void> = []

  constructor() {}

  start() {
    this.state = 'recording'
  }

  addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject
  ) {
    if (type === 'stop') {
      this.stopListeners.push(() => {
        if (typeof listener === 'function') {
          listener(new Event('stop'))
        } else {
          listener.handleEvent(new Event('stop'))
        }
      })
    }
  }

  stop() {
    this.ondataavailable?.({
      data: new Blob(['test audio'])
    } as BlobEvent)

    this.state = 'inactive'

    this.stopListeners.forEach((listener) => listener())
  }
}

describe('useAudioRecorder', () => {
  let mockTrack: { stop: ReturnType<typeof vi.fn> }
  let mockStream: MediaStream
  let getUserMediaMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    Object.defineProperty(window, 'isSecureContext', {
      configurable: true,
      value: true
    })

    mockTrack = {
      stop: vi.fn()
    }

    mockStream = {
      getTracks: () => [mockTrack]
    } as unknown as MediaStream

    getUserMediaMock = vi.fn().mockResolvedValue(mockStream)

    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: {
        getUserMedia: getUserMediaMock
      }
    })

    vi.stubGlobal('MediaRecorder', MockMediaRecorder)
  })

  it('should start with idle status', () => {
    const { result } = renderHook(() => useAudioRecorder())

    expect(result.current.status).toBe('idle')
    expect(result.current.elapsedSeconds).toBe(0)
    expect(result.current.stream).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it('should start recording after microphone permission', async () => {
    const { result } = renderHook(() => useAudioRecorder())

    await act(async () => {
      await result.current.start()
    })

    expect(getUserMediaMock).toHaveBeenCalledWith({
      audio: true
    })

    expect(result.current.status).toBe('recording')
    expect(result.current.stream).toBe(mockStream)
  })

  it('should show an error when microphone permission is denied', async () => {
    getUserMediaMock.mockRejectedValue(
      Object.assign(new Error('Permission denied'), {
        name: 'NotAllowedError'
      })
    )

    const { result } = renderHook(() => useAudioRecorder())

    await act(async () => {
      await result.current.start()
    })

    expect(result.current.status).toBe('error')
    expect(result.current.error).toContain(
      'Microphone permission was denied'
    )
  })

  it('should stop recording and return an audio Blob', async () => {
    const { result } = renderHook(() => useAudioRecorder())

    await act(async () => {
      await result.current.start()
    })

    let audioBlob: Blob | null = null

    await act(async () => {
      audioBlob = await result.current.stop()
    })

    const recordedBlob = audioBlob as Blob | null

    expect(recordedBlob).toBeInstanceOf(Blob)
    expect(recordedBlob?.size).toBeGreaterThan(0)
    expect(recordedBlob?.type).toBe('audio/webm')
    expect(result.current.status).toBe('stopped')
    expect(result.current.stream).toBeNull()
  })

  it('should release the microphone when recording stops', async () => {
    const { result } = renderHook(() => useAudioRecorder())

    await act(async () => {
      await result.current.start()
    })

    await act(async () => {
      await result.current.stop()
    })

    expect(mockTrack.stop).toHaveBeenCalled()
  })
})

