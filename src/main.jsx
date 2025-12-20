import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greeting from './Greeting.jsx'
import ContactButtons from "./Buttons.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Greeting />
    <ContactButtons />
    <ContactButtons />
  </StrictMode>,
)
