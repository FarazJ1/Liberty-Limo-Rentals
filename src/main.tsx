import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppWithRouter from './App.tsx';
import './index.css';

// Performance optimization: Create root with concurrent features
const root = createRoot(document.getElementById('root')!, {
  // Enable concurrent features for better performance
  identifierPrefix: 'liberty-limo-'
});

root.render(
  <StrictMode>
    <AppWithRouter />
  </StrictMode>
)