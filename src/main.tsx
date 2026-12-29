import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { dirOf, localeOf } from './i18n/locale'

// Set language and direction before first paint; RootLayout keeps them in sync afterwards.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const locale = localeOf(window.location.pathname.slice(base.length) || '/')
document.documentElement.lang = locale
document.documentElement.dir = dirOf(locale)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
