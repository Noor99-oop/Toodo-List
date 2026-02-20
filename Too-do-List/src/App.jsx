import { useState } from 'react';
import './App.css';
import ToodoPage from './assets/Components/ToodoPage/ToodoPage';
import ToodoAdd from './assets/Components/ToodoAdd/ToodoAdd';
import ToodoCompleted from './assets/Components/ToodoCompleted/ToodoCompleted';
import ToodoEdit from './assets/Components/ToodoEdit/ToodoEdit';

function App() {
  const [todos, setTodos] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [page, setPage] = useState("todo");
    const [editTodo, setEditTodo] = useState(null);
  const addTodo = (todo) => {
    setTodos(prev => [...prev, todo]);
  };
  const deleteTodo = (id) => setTodos(todos.filter(t => t !== id));

  const completeTodo = (todo) => {
    if (!todo) return;
    setCompleted(prev => {
      if (!prev) return [todo];
      const alreadyExists = prev.find(t => t.id === todo.id);
      if (alreadyExists) return prev;
      return [...prev, todo];
    });
    setPage("completed");
  };
  const editTodoFunc = (todo) => {
    setEditTodo(todo);
    setPage("edit");
  };
  const updateTodo = (updatedTodo) => {
    setTodos(prev =>
      prev.map(t => t.id === updatedTodo.id ? updatedTodo : t)
    );
    setPage("todo");
    setEditTodo(null);
  };
  return (
    <>
      <ToodoPage
        todos={todos}
        deleteTodo={deleteTodo}
        completeTodo={completeTodo}
        addTodo={addTodo}
        editTodo={editTodoFunc}
      />
      <ToodoAdd addTodo={addTodo} />
      {page === "completed" && (
        <ToodoCompleted completed={completed} />
      )}

      {page === "edit" && (
        <ToodoEdit
          editTodo={editTodo}
          updateTodo={updateTodo}
          setPage={setPage}
        />
      )}
    </>
  )
}

export default App
