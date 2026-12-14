import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
// No StrictMode: its practice unmount makes react-three-fiber force the
// WebGL context lost, so in development the bubbles never showed and the
// plain page took over. Production never ran it, so nothing changes there.
root.render(<App />);
