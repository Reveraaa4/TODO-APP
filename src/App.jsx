import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
   const [task, setTask] = useState('');
   const [todos, setTodos] = useState([]);
   const isFirstRender = useRef(true);

   useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos'));
    if (storedTodos) {
      setTodos(storedTodos);
    }
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const remaining = todos.filter((todo) => !todo.completed).length;
    document.title = `TODO App - ${remaining} remaining`;
  }, [todos]);


   const handleAddTodo = () => {
    if (task.trim()=== '') return; // Cegah menambahkan todo kosong
       const newTodo = {
        id: Date.now(), // ID unik berdasarkan timestamp
        text: task,
        completed: false,
       };
       setTodos([...todos, newTodo]); // Tambahkan todo baru ke daftar
       setTask(''); // Reset input setelah menambahkan
   }

    const toggleComplete = (id) => {
      const updatedTodos = todos.map ((todo)=>todo.id===id? {...todo, completed: !todo.completed} : todo);
      setTodos(updatedTodos);
    }

    const deleteTodo = (id) => {
      const filteredTodos = todos.filter((todo) => todo.id !== id);
      setTodos(filteredTodos);
    }



  return (
    <div className="App">
      <h1>TODO APP</h1>
      <div className="input-container">
        <input 
        type="text" 
        placeholder="Tambahkan todo..." 
        value = {task}
        onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li 
          key = {todo.id}
          style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
           >
            {todo.text}
            <button onClick={() => toggleComplete(todo.id)}> {'\u2713'} </button>
            <button onClick={() => deleteTodo(todo.id)}> {'\u{1F5D1}'} </button>
            </li>
        ))}
        </ul>
    </div>
  );
}

export default App;