import React, { useState } from 'react';

const TodoForm = ({ onSubmit, initialTodo = null, onCancel }) => {
  const [formData, setFormData] = useState({
    title: initialTodo?.title || '',
    description: initialTodo?.description || '',
    completed: initialTodo?.completed || false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    
    onSubmit(formData);
    
    if (!initialTodo) {
      setFormData({ title: '', description: '', completed: false });
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter todo title..."
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description (optional)..."
          rows="3"
        />
      </div>
      
      {initialTodo && (
        <div className="form-group checkbox-group">
          <label htmlFor="completed">
            <input
              type="checkbox"
              id="completed"
              name="completed"
              checked={formData.completed}
              onChange={handleChange}
            />
            Completed
          </label>
        </div>
      )}
      
      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {initialTodo ? 'Update Todo' : 'Add Todo'}
        </button>
        {onCancel && (
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TodoForm;
