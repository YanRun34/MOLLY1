import MollyH5 from './MollyH5'
import { AudioProvider } from './audio/AudioProvider'

export default function App() {
  return (
    <AudioProvider>
      <MollyH5 />
    </AudioProvider>
  )
}
