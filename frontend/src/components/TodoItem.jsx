import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <h3>{todo.title}</h3>
        {todo.description && <p>{todo.description}</p>}
      </div>
      <div className="todo-actions">
        <button 
          className={`toggle-btn ${todo.completed ? 'completed' : ''}`}
          onClick={() => onToggle(todo.id, todo.completed)}
        >
          {todo.completed ? 'Undo' : 'Complete'}
        </button>
        <button 
          className="edit-btn"
          onClick={() => onEdit(todo)}
        >
          Edit
        </button>
        <button 
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
