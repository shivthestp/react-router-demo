import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* Step # 1: App is wrapped with BrowserRouter */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)
