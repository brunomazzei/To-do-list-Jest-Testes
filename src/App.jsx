import React, { useState } from 'react';
import TodoList from './components/TodoList';
import TodoItem from './components/TodoItem';

// Componente principal da aplicação
// Gerencia o estado global das tarefas e a lógica de adicionar novas tarefas
function App() {
  // Estado para armazenar a lista de tarefas
  const [todos, setTodos] = useState([]);
  
  // Estado para controlar o input de nova tarefa
  const [newTodo, setNewTodo] = useState('');

  // Função para adicionar uma nova tarefa à lista
  const addTodo = (e) => {
    e.preventDefault();
    
    // Verifica se o input não está vazio (após remover espaços em branco)
    if (newTodo.trim() === '') {
      return;
    }

    // Cria uma nova tarefa com ID único e status de não concluída
    const todo = {
      id: Date.now(),
      text: newTodo.trim(),
      completed: false
    };

    // Adiciona a nova tarefa ao início da lista
    setTodos(prevTodos => [todo, ...prevTodos]);
    
    // Limpa o input
    setNewTodo('');
  };

  // Função para alternar o status de conclusão de uma tarefa
  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Função para remover uma tarefa da lista
  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app-container" data-testid="app-container">
      <h1 className="app-title" data-testid="app-title">📝 To-Do List</h1>
      
      {/* Formulário para adicionar novas tarefas */}
      <form onSubmit={addTodo} className="todo-form" data-testid="todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Digite uma nova tarefa..."
          className="todo-input"
          data-testid="todo-input"
        />
        <button
          type="submit"
          className="add-button"
          disabled={newTodo.trim() === ''}
          data-testid="add-button"
        >
          Adicionar
        </button>
      </form>

      {/* Lista de tarefas */}
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App; 