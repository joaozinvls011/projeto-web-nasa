import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CustomProvider } from 'rsuite';
import 'rsuite/dist/rsuite.min.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CustomProvider theme="dark">
      <App />
    </CustomProvider>
  </StrictMode>,
)
