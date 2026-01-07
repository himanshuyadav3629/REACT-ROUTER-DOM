import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
	// Wrap the app with BrowserRouter so React Router can track the URL
	// BrowserRouter enables client-side routing and prevents full page reloads
	<BrowserRouter>
		<App />
	</BrowserRouter>
)
