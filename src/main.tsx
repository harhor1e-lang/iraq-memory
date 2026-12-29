import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

// Recovery mode: remove stale service-worker caches that can leave GitHub Pages blank.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations()
      await Promise.all(registrations.map(registration => registration.unregister()))
      if ('caches' in window) {
        const keys = await caches.keys()
        await Promise.all(keys.map(key => caches.delete(key)))
      }
    } catch {
      // Rendering must continue even when browser storage is unavailable.
    }
  })
}

const root = document.getElementById('root')
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode><App /></React.StrictMode>,
  )
}
