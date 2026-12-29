import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { routeFor } from './useRoute'
import './styles.css'

const root = document.getElementById('root')
const app = <StrictMode><App initialRoute={routeFor(window.location.pathname)} /></StrictMode>

// Built pages already contain their HTML. The dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
