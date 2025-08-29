import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/Navber.jsx'
import LandingPage from './components/LandingPage.jsx'
import VoiceInput from './components/VoiceInput.jsx'
import OutputPage from './components/OutputPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar/>
    <LandingPage/>
    <OutputPage/>
    {/* <VoiceInput/> */}
  </StrictMode>,
)
