const API_BASE = 'http://localhost:3000/todos'; // adjust to your backend port

// Helper to get auth headers
const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

// Get all todos
export const fetchTodos = async () => {
  const response = await fetch(API_BASE, {
    headers: getAuthHeaders()
  });
  if (!response.ok) throw new Error('Failed to fetch todos');
  return response.json();
};

// Create a todo
export const createTodo = async (title, description) => {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, description })
  });
  if (!response.ok) throw new Error('Failed to create todo');
  return response.json();
};

// Update a todo
export const updateTodo = async (id, title, description) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, description })
  });
  if (!response.ok) throw new Error('Failed to update todo');
  return response.json();
};

// Delete a todo
export const deleteTodo = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  if (!response.ok) throw new Error('Failed to delete todo');
  return response.json();
};

// Get single todo
export const fetchSingleTodo = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) throw new Error('Failed to fetch todo');
  return response.json();
};