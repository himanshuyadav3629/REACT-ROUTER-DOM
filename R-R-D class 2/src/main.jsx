import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// BrowserRouter: provides HTML5 history support and enables client-side routing.
// It listens to URL changes and allows React Router components (Routes, Link,
// NavLink, Outlet) to work without full page reloads. Wrap your entire app
// with it (usually in main.jsx).
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App/>
  </BrowserRouter>
)
