import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (task.trim() === '') return;

    alert(`Task Added: ${task}`);
    const newTodo = { task, date, time };
    setTodos([...todos, newTodo]);

    // Clear inputs
    setTask('');
    setDate('');
    setTime('');
  };

const handleRemove = (index) => {
  const confirmed = confirm("Deleted cannot be retained. Do you want to delete?");
  if (confirmed) {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  }
};

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to top right, #bfdbfe, #ffffff, #fbcfe8)',
      padding: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '1rem',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
        padding: '1.5rem',
        width: '100%',
        maxWidth: '400px',
        transition: '0.3s',
      }}>
        <h1 style={{
          fontSize: '1.75rem',
          fontWeight: '800',
          textAlign: 'center',
          color: '#2563eb',
          marginBottom: '1.5rem',
          letterSpacing: '0.05em',
        }}>
          📝 Todo App
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <input
            type="text"
            style={{
              border: '1px solid #d1d5db',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              outline: 'none',
            }}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task"
          />
          <input
            type="date"
            style={{
              border: '1px solid #d1d5db',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              outline: 'none',
            }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            style={{
              border: '1px solid #d1d5db',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              outline: 'none',
            }}
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <button
            style={{
              backgroundColor: '#3b82f6',
              color: 'white',
              fontWeight: '600',
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              border: 'none',
              cursor: 'pointer',
            }}
            onClick={handleAdd}
          >
            ➕ Add Task
          </button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {todos.map((item, index) => (
            <li
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
                backgroundColor: '#f9fafb',
                padding: '0.75rem',
                marginBottom: '0.75rem',
                borderRadius: '0.375rem',
                border: '1px solid #e5e7eb',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              }}
            >
              <div>
                <p style={{ fontWeight: '500', color: '#1f2937' }}>{item.task}</p>
                <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  📅 {item.date} ⏰ {item.time}
                </p>
              </div>
              <button
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '0.375rem',
                  border: 'none',
                  cursor: 'pointer',
                  alignSelf: 'flex-start',
                  marginTop: '0.5rem',
                }}
                onClick={() => handleRemove(index)}
              >
                🗑 Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
