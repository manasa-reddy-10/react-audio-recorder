
import { useEffect, useState } from 'react'
import useAudioRecorder from './hooks/useAudioRecorder'
import './App.css'

function App() {
  const {
    status,
    start,
    stop,
    elapsedSeconds,
    error
  } = useAudioRecorder()

  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [sampleRate, setSampleRate] = useState<number | null>(null)

  async function handleStart() {
    const audioContext = new AudioContext({
      sampleRate: 16000,
    })

    setSampleRate(audioContext.sampleRate)

    await start()
  }

  async function handleStop() {
    const audioBlob = await stop()

    if (audioBlob) {
      const url = URL.createObjectURL(audioBlob)
      setAudioUrl(url)

      console.log('Recording completed!')
      console.log('Audio Blob:', audioBlob)
      console.log('Audio size:', audioBlob.size, 'bytes')
    }
  }

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl)
      }
    }
  }, [audioUrl])

  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60

  const formattedTime =
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return (
    <div>
      <h1>Audio Recorder</h1>

      <p>Record your voice and play it back.</p>

      <h2>{formattedTime}</h2>

      <p>Status: {status}</p>

      <p>
        Sample Rate: {sampleRate !== null ? `${sampleRate} Hz` : 'Not started'}
      </p>

      <button
        type="button"
        onClick={handleStart}
        disabled={status === 'recording' || status === 'requesting-permission'}
      >
        Record
      </button>

      <button
        type="button"
        onClick={handleStop}
        disabled={status !== 'recording'}
      >
        Stop
      </button>

      {error && <p>{error}</p>}

      {audioUrl && (
        <div>
          <h3>Your Recording</h3>
          <audio controls src={audioUrl} />
        </div>
      )}
    </div>
  )
}

export default App

