import { useState, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import FilterBar from './components/FilterBar'
import TodoItem from './components/TodoItem'
import AddTodoForm from './components/AddTodoForm'

function App() {
  // State for Todos
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // State for Filter
  const [filter, setFilter] = useState('All');

  const categories = ['Work', 'Personal', 'Shopping', 'Health', 'Code'];

  // Effects
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Actions
  const addTodo = ({ text, category, priority }) => {
    const newTodo = {
      id: Date.now(),
      text,
      category,
      priority,
      completed: false,
      date: new Date().toISOString(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Derived State
  const filteredTodos = todos.filter(todo => {
    if (filter === 'All') return true;
    return todo.category === filter;
  });

  const completedCount = todos.filter(t => t.completed).length;

  // Sorting: Pending first, then by Priority (High > Medium > Low)
  filteredTodos.sort((a, b) => {
    if (a.completed === b.completed) {
      const priorityWeight = { High: 3, Medium: 2, Low: 1 };
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    }
    return a.completed ? 1 : -1;
  });

  return (
    <>
      <Header taskCount={todos.length} completedCount={completedCount} />
      
      <main style={{ flex: 1 }}>
        <AddTodoForm addTodo={addTodo} categories={categories} />
        
        <FilterBar 
          categories={categories} 
          currentFilter={filter} 
          setFilter={setFilter} 
        />

        <div style={{ paddingBottom: '2rem' }}>
          {filteredTodos.length === 0 ? (
             <div style={{ 
               textAlign: 'center', 
               color: 'var(--text-tertiary)', 
               padding: '4rem 1rem',
               border: '2px dashed var(--card-border)',
               borderRadius: '16px'
             }}>
               {todos.length === 0 ? "No tasks yet. Start by adding one!" : "No tasks in this category."}
             </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                toggleTodo={toggleTodo} 
                deleteTodo={deleteTodo} 
              />
            ))
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default App
