import React from 'react';

// Componente que renderiza uma tarefa individual
// Recebe a tarefa como prop e as funções de callback para manipulação
const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      data-testid={`todo-item-${todo.id}`}
    >
      {/* Texto da tarefa */}
      <span 
        className="todo-text"
        data-testid={`todo-text-${todo.id}`}
      >
        {todo.text}
      </span>
      
      {/* Botões de ação */}
      <div className="todo-actions">
        {/* Botão para marcar como concluída/não concluída */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`complete-button ${todo.completed ? 'completed' : ''}`}
          data-testid={`complete-button-${todo.id}`}
        >
          {todo.completed ? '✓ Concluída' : '✓ Concluir'}
        </button>
        
        {/* Botão para remover a tarefa */}
        <button
          onClick={() => onDelete(todo.id)}
          className="delete-button"
          data-testid={`delete-button-${todo.id}`}
        >
          🗑️ Remover
        </button>
      </div>
    </li>
  );
};

export default TodoItem; 