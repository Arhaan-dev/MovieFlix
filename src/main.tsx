import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router'
import { GenresProvider } from './context/genres.context'
import { SearchProvider } from './context/seachResult.context'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SearchProvider>
        <GenresProvider>
          <App />
        </GenresProvider>
      </SearchProvider>
    </BrowserRouter>
  </StrictMode>,
)
