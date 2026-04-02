import { useState, useEffect } from 'react';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api/todo-CRUD';
import '../assets/pages.css'



function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form state for new todo
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Editing state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // Load todos on mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await fetchTodos();
      setTodos(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    try {
      const newTodo = await createTodo(title, description);
      setTodos([newTodo, ...todos]); // add to top
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this todo?')) {
      try {
        await deleteTodo(id);
        setTodos(todos.filter(todo => todo._id !== id));
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  const handleUpdate = async (id) => {
    if (!editTitle.trim() || !editDescription.trim()) return;
    try {
      const updated = await updateTodo(id, editTitle, editDescription);
      setTodos(todos.map(todo => todo._id === id ? updated : todo));
      cancelEdit();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading todos...</div>;

  return (
    <div className="todo-container">
      <h2>My Todo List</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Create Todo Form */}
      <form className="todo-form" onSubmit={handleCreate}>
        <input className='todo-form'
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input className='todo-form'
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add Todo</button>
      </form>

      {/* Todo List */}
      <ul>
        {todos.length === 0 && <li>No todos yet. Create one!</li>}
        {todos.map(todo => (
          <li key={todo._id} style={{ marginBottom: '1rem', border: '1px solid #ccc', padding: '0.5rem' }}>
            {editingId === todo._id ? (
              // Edit mode
              <div>
                <input className="todo-form"
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input className='todo-form'
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
                <button onClick={() => handleUpdate(todo._id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </div>
            ) : (
              // View mode
              <div>
                <strong>{todo.title}</strong>
                <p>{todo.description}</p>
                <button onClick={() => startEdit(todo)}>Edit</button>
                <button onClick={() => handleDelete(todo._id)}>Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
      <a href="/">Back to Home</a>
    </div>
  );
}

export default TodoList;





