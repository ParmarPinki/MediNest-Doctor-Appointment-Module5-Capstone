import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { store } from './app/store';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><Provider store={store}><BrowserRouter><App /><Toaster position="top-right" toastOptions={{ style: { borderRadius: '14px', fontSize: '13px' } }} /></BrowserRouter></Provider></React.StrictMode>
);
