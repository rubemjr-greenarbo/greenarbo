window.storage = {
  async get(key) {
    const v = localStorage.getItem('gab_' + key);
    return v === null ? null : { key, value: v };
  },
  async set(key, value) {
    localStorage.setItem('gab_' + key, value);
    return { key, value };
  },
  async delete(key) {
    localStorage.removeItem('gab_' + key);
    return { key, deleted: true };
  },
  async list(prefix) {
    const keys = Object.keys(localStorage)
      .filter((k) => k.startsWith('gab_' + (prefix || '')))
      .map((k) => k.replace('gab_', ''));
    return { keys };
  },
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
