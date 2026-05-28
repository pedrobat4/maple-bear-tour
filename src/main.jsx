import React from 'react'
import ReactDOM from 'react-dom/client'
import { install } from '@twind/core'
import config from './twind.config.js'
import App from './App.jsx'

// Ativa o shim do Twind: processa os className automaticamente.
install(config)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
