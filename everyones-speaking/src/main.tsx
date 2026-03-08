import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

console.log('Build Timestamp: 2026-02-08 19:42:00 KST (v0.1.2 - Asset Path Fix)');
const rootElement = document.getElementById('root');
console.log('Root element:', rootElement);

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  console.log('React render initiated');
} else {
  console.error('Failed to find root element');
}
