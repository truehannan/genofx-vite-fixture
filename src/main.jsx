import React from 'react';
import { createRoot } from 'react-dom/client';
function App() { return <h1 data-testid="app">Vite React fixture works</h1>; }
createRoot(document.getElementById('root')).render(<App />);
