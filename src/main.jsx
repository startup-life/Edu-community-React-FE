import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { DialogProvider } from './context/DialogContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 전역 회원정보를 제공하기 위해 App을 AuthProvider로 감싼다. */}
    <AuthProvider>
      {/* 전역 다이얼로그(alert/confirm)를 제공하기 위해 DialogProvider로 감싼다. */}
      <DialogProvider>
        <App />
      </DialogProvider>
    </AuthProvider>
  </StrictMode>
);
