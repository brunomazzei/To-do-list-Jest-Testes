import React from 'react';

// Teste didático do arquivo index.jsx
describe('index.jsx', () => {
  test('deve importar React corretamente', () => {
    expect(React).toBeDefined();
  });

  test('deve ter a estrutura básica do React 18', () => {
    const { createRoot } = require('react-dom/client');
    expect(createRoot).toBeDefined();
  });

  test('deve ter o elemento root no DOM', () => {
    document.body.innerHTML = '<div id="root"></div>';
    const rootElement = document.getElementById('root');
    expect(rootElement).toBeInTheDocument();
  });

  test('deve ter o App importado corretamente', () => {
    const App = require('./App').default;
    expect(App).toBeDefined();
    expect(typeof App).toBe('function');
  });

  test('deve ter o CSS importado', () => {
    // Verifica se o arquivo CSS existe
    const fs = require('fs');
    const path = require('path');
    const cssPath = path.join(__dirname, 'index.css');
    expect(fs.existsSync(cssPath)).toBe(true);
  });
}); 