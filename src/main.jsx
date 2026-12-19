import React, { Suspense, lazy, useState } from 'react';
import { createRoot } from 'react-dom/client';
import logo from './assets/logo.png';
const About = lazy(() => import('./About.jsx'));
function App() {
  const [show, setShow] = useState(false);
  return (
    <main>
      <h1 data-testid="app">Vite React fixture works</h1>
      <p>Unicode check: مرحبا بالعالم · 你好 · 🚀</p>
      <img src={logo} alt="logo" width="64" height="64" />
      <button onClick={() => setShow(true)}>Load about</button>
      <Suspense fallback={<p>loading</p>}>{show && <About />}</Suspense>
    </main>
  );
}
createRoot(document.getElementById('root')).render(<App />);
