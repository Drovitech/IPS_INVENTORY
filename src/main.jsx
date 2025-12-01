import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRoutes from './components/routes/AppRoutes';
import './index.css';
import { InventoryProvider } from './components/context/InventoryContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <InventoryProvider>
      <AppRoutes />
    </InventoryProvider>
  </React.StrictMode>
);
