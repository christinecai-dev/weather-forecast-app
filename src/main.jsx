import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(//createRoot : connection between React and DOM
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
