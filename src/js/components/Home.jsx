import React, { useState } from "react";

const Home = () => {
  // estado de las tareas
  const [todos, setTodos] = useState([]);
  // estado input
  const [inputValue, setInputValue] = useState("");

  // funcion agregar tarea con enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      setTodos([...todos, inputValue.trim()]);
      setInputValue("");
    }
  };

  // funcion borrar tarea
  const deleteTodo = (indexToDelete) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">

          <h1 className="todos-title">todos</h1>

          <input
            type="text"
            className="form-control left-padding"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <ul className="list-group mt-0">
            {todos.length === 0 && (
              <li className="list-group-item text-muted left-padding">
                No hay tareas
              </li>
            )}

            {todos.map((todo, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center todo-item left-padding"
              >
                {todo}
                <span
                  className="delete-btn"
                  onClick={() => deleteTodo(index)}
                >
                  ❌
                </span>
              </li>
            ))}

            <li className="list-group-item text-muted items-left">
              {todos.length} item{todos.length !== 1 && "s"} left
            </li>
            <div className="todo-shadow shadow-1"></div>
            <div className="todo-shadow shadow-2"></div>

          </ul>

        </div>
      </div>
    </div>
  );
};

export default Home;
