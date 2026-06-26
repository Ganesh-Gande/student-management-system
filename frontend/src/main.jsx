import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          borderRadius: '10px',
          fontFamily: 'inherit',
        },
        success: {
          style: { background: '#22c55e', color: '#fff' },
          iconTheme: { primary: '#fff', secondary: '#22c55e' },
        },
        error: {
          style: { background: '#ef4444', color: '#fff' },
          iconTheme: { primary: '#fff', secondary: '#ef4444' },
        },
      }}
    />
  </React.StrictMode>
);
