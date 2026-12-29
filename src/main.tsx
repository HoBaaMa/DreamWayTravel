import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { currentLocale, dirOf } from './i18n/locale'

// Set language and direction before first paint; RootLayout keeps them in sync afterwards.
const locale = currentLocale()
document.documentElement.lang = locale
document.documentElement.dir = dirOf(locale)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
