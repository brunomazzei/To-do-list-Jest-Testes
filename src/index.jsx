import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Ponto de entrada principal da aplicação
// Usando React 18 com createRoot para melhor performance
const container = document.getElementById('root');
const root = createRoot(container);

// Renderiza o componente App no elemento root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
); 