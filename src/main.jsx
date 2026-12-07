import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import GlobalStyles from './styles/globalStyles.js';
import { ToastContainer } from 'react-toastify';
import AppProvider from './hooks/index.jsx';
import { BrowserRouter } from 'react-router-dom';
import { Router } from './routes/index.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
      <GlobalStyles />
      <ToastContainer autoClose={3000} theme="dark" />
    </AppProvider>
  </StrictMode>,
);
