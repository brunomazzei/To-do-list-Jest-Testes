import React from 'react';
import TodoItem from './TodoItem';

// Componente que renderiza a lista de tarefas
// Recebe as tarefas como props e as funções de callback para manipulação
const TodoList = ({ todos, onToggle, onDelete }) => {
  // Se não há tarefas, mostra uma mensagem de lista vazia
  if (todos.length === 0) {
    return (
      <div className="empty-message" data-testid="empty-message">
        ✨ Nenhuma tarefa ainda! Adicione sua primeira tarefa acima.
      </div>
    );
  }

  // Renderiza a lista de tarefas
  return (
    <ul className="todo-list" data-testid="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList; 