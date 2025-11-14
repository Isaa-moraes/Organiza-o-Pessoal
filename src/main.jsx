import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './styles/App.jsx'

// Importando estilos globais
import './styles/index.css'
import './styles/globals.css'
import './styles/App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)