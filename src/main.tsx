import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Arabic RTL is the first implementation target.
document.documentElement.lang = 'ar'
document.documentElement.dir = 'rtl'
document.title = 'DreamWay Travel | اكتشف رحلتك حسب إحساسك'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
