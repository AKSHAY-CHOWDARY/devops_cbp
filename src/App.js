import React from "react";
import Header from "./components/Header";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";

function App() {
  const { todos, loading, add, remove } = useTodos();

  return (
    <div>
      <Header />
      <div className="container my-4" style={{ maxWidth: "600px" }}>
        <AddTodoForm onAdd={add} />
        {loading ? (
          <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading…</span>
            </div>
          </div>
        ) : (
          <TodoList todos={todos} onDelete={remove} />
        )}
      </div>
    </div>
  );
}

export default App;
