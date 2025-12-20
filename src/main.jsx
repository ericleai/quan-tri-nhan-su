import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Lucide auto-replace for non-react usage context if needed, 
// but we are using React components. 
// However, if we used any vanilla HTML strings, we might need it.
// In this React app, we rely on lucide-react components.

import ErrorBoundary from './components/common/ErrorBoundary'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
