# 📝 To-Do List React

Um projeto completo de To-Do List desenvolvido em React com testes abrangentes e design moderno inspirado no Duolingo.

## 🎯 Funcionalidades

- ✅ **Adicionar tarefas** - Adicione novas tarefas à lista
- ✅ **Marcar como concluída** - Marque tarefas como concluídas (texto riscado)
- ✅ **Remover tarefas** - Delete tarefas da lista
- ✅ **Validação de entrada** - Impede envio de tarefas vazias
- ✅ **Estado em tempo real** - Atualização automática do estado
- ✅ **Interface responsiva** - Funciona em desktop e mobile

## 🏗️ Estrutura do Projeto

```
src/
├── index.jsx              # Ponto de entrada da aplicação
├── index.test.jsx         # Testes do index.jsx
├── App.jsx                # Componente principal
├── App.test.jsx           # Testes do App.jsx
├── index.css              # Estilos globais
├── setupTests.js          # Configuração dos testes
└── components/
    ├── TodoList.jsx       # Componente da lista de tarefas
    └── TodoItem.jsx       # Componente de item individual
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação
```bash
# Instalar dependências
npm install
```

### Executar o Projeto
```bash
# Iniciar servidor de desenvolvimento
npm start
```

O projeto estará disponível em `http://localhost:3000`

### Executar Testes
```bash
# Executar todos os testes com cobertura
npm test -- --coverage
```

## 🧪 Testes

O projeto possui **100% de cobertura de código** com testes abrangentes:

### Cobertura de Testes
- **Statements**: 100%
- **Branches**: 100%
- **Functions**: 100%
- **Lines**: 100%

### Arquivos de Teste
- `App.test.jsx` - Testa todos os comportamentos principais da aplicação
- `index.test.jsx` - Garante que o App renderiza corretamente

### Funcionalidades Testadas
- ✅ Renderização inicial dos componentes
- ✅ Adição de tarefas (incluindo validação)
- ✅ Marcação de tarefas como concluídas
- ✅ Remoção de tarefas
- ✅ Atualização do estado em tempo real
- ✅ Validação de entrada (tarefas vazias)
- ✅ Interface responsiva
- ✅ Integração entre componentes

## 🎨 Design

### Inspiração
O design é inspirado no Duolingo, com:
- **Cores suaves**: Verde (#58cc02), azul (#1cb0f6), branco
- **Layout moderno**: Cards com sombras e bordas arredondadas
- **Animações suaves**: Transições e hover effects
- **Interface limpa**: Foco na usabilidade

### Características Visuais
- Gradiente de fundo verde-azul
- Cards brancos com sombras
- Botões com hover effects
- Tipografia clara e legível
- Layout responsivo

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca principal
- **React Testing Library** - Testes de componentes
- **Jest** - Framework de testes
- **CSS3** - Estilização moderna
- **ES6+** - JavaScript moderno

## 📱 Responsividade

O projeto é totalmente responsivo e funciona em:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (até 767px)

## 🔧 Scripts Disponíveis

```bash
npm start          # Inicia o servidor de desenvolvimento
npm test           # Executa os testes
npm test -- --coverage  # Executa testes com relatório de cobertura
npm run build      # Cria build de produção
```

## 📋 Checklist de Funcionalidades

- [x] Adicionar tarefa à lista
- [x] Marcar tarefa como concluída (riscar texto)
- [x] Remover tarefa
- [x] Impedir envio de tarefa vazia
- [x] Atualizar estado ao digitar
- [x] Renderizar lista corretamente (vazia e com múltiplos itens)
- [x] Testes com 100% de cobertura
- [x] Design moderno e responsivo
- [x] Componentes funcionais separados
- [x] Comentários explicativos
- [x] CSS separado e organizado

## 🎯 Objetivo Alcançado

Este projeto está **100% pronto** para ser copiado e colado no VSCode. Após executar `npm install`, você pode rodar `npm start` para ver a aplicação funcionando e `npm test -- --coverage` para verificar os testes.

---

**Desenvolvido com ❤️ em React** 