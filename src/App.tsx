import { useEffect, useState } from 'react'
import useAudioRecorder from './hooks/useAudioRecorder'
import './App.css'

function App() {
  const { status, start, stop, elapsedSeconds, error } = useAudioRecorder()
  const [audioUrl, setAudioUrl] = useState<string | null>(null)

  useEffect(() => () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl)
  }, [audioUrl])

  async function handleStop() {
    const blob = await stop()
    if (blob) setAudioUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(blob) })
  }

  return (
    <main>
      <h1>LT-03 Audio Recorder</h1>
      <p>Status: {status}</p>
      <p>Elapsed seconds: {elapsedSeconds}</p>
      <button onClick={() => void start()} disabled={status === 'recording' || status === 'requesting-permission'}>Record</button>
      <button onClick={() => void handleStop()} disabled={status !== 'recording'}>Stop</button>
      {error && <p role="alert">{error}</p>}
      {audioUrl && <audio controls src={audioUrl} />}
    </main>
  )
}

export default App

