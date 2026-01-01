import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { register } from './service-worker';
import App from './App';
import Login from './Login';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {localStorage.getItem('loginUser') != '' &&
    localStorage.getItem('loginUser') != undefined ? (
      <App />
    ) : (
      <Login />
    )}
  </React.StrictMode>
);

// 서비스 워커 등록
register();
