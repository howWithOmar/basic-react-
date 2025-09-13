import React, { useState } from "react";

const Todo = () => {
  const [todos, setTodos] = useState([]); //todos=[]
  const [inputValue, setInputValue] = useState(""); //inputValue='todo1'
//--------------
  const addTodo = () => {
    if (inputValue.trim() !== "") {
      setTodos([
        ...todos,
        { id: Date.now(), text: inputValue, completed: false },
      ]);
      setInputValue("");
    }
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };
  //-----------------
  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          placeholder="Add a new todo..."
          onKeyPress={handleKeyPress}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={addTodo}>Add todo</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <span onClick={() => toggleComplete(todo.id)}>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p className="empty-message"> No todo yet. Add one above!</p>}
    </div>
  );
};

export default Todo;
