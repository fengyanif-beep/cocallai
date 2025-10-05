import React from 'react';
import ReactDOM from 'react-dom/client';
// Fix: Corrected import path for App component. The error was likely due to invalid content in App.tsx causing a module resolution failure.
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
