import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import '@tailwindplus/elements'
import './index.css'
import App from './App.jsx'
import ScrollToTop from './components/Sections/ScrollToTop.jsx';
import { HelmetProvider } from 'react-helmet-async';
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <HelmetProvider>
    <ScrollToTop/>
    <App />
   </HelmetProvider>
   </BrowserRouter>
  </StrictMode>,
)
