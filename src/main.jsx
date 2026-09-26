import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // No <StrictMode>: its dev double-mount makes R3F force-lose the Lanyard's WebGL context (card vanishes).
  <App />,
)
