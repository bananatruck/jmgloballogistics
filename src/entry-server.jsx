import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { meta, SITE } from './meta'
export const render = (route) => renderToString(<StrictMode><App initialRoute={route} /></StrictMode>)
