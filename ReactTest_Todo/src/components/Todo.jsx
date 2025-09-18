import React, { useEffect, useState } from 'react';

const Todo = () => {
  const [todos, setTodos] = useState("");
  const [allTodos, setAllTodos] = useState([]);
  const [filter, setFilter] = useState("All");

  const handleChange = (e) => {
    setTodos(e.target.value);
  };

  const handleSubmit = () => {
   
    const newTodo = { text: todos, done: false };
    const updatedTodos = [...allTodos, newTodo];
    setAllTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodos("");
  };

  const deleteTodo = (id) => {
    const updatedTodos = allTodos.filter((_, idx) => idx !== id);
    setAllTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  const markAsDone = (id) => {
    const updatedTodos = allTodos.map((todo, idx) =>
      idx === id ? { ...todo, done: !todo.done } : todo
    );
    setAllTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setAllTodos(savedTodos);
  }, []);

  
  const filteredTodos = allTodos.filter(todo => {
    if (filter === "All") return true;
    if (filter === "Completed") return todo.done;
    if (filter === "Pending") return !todo.done;
    return true;
  });

  return (
    <div>
     
      <input
        onChange={handleChange}
        value={todos}
        type="text"
        className="border border-black p-1"
      />
      <button
        onClick={handleSubmit}
        className="p-2 px-4 ml-4 bg-black text-white rounded-sm"
      >
        Add
      </button>
      <br />
       <div className="my-2">
        <button
          onClick={() => setFilter("All")}
          className="bg-blue-400 p-1 px-3 mr-2 rounded-sm"
        >
          All
        </button>
        <button
          onClick={() => setFilter("Completed")}
          className="bg-blue-400 p-1 px-3 mr-2 rounded-sm"

        >
          Completed
        </button>
        <button
          onClick={() => setFilter("Pending")}
          className="bg-blue-400 p-1 px-3 mr-2 rounded-sm"
          
        >
          Pending
        </button>
      </div>
      {filteredTodos.map((todo, idx) => (
        <h2
          key={idx}
          className={todo.done ? "line-through" : ""}
        >
          {todo.text}
          <button
            onClick={() => markAsDone(idx)}
            className="ml-2 my-2 p-1 bg-yellow-200 rounded-sm"
          >
            Done
          </button>
          <button
            className="ml-2 my-2 p-1 bg-red-600 text-white rounded-sm"
            onClick={() => deleteTodo(idx)}
          >
            Delete
          </button>
        </h2>
      ))}
    </div>
  );
};

export default Todo;