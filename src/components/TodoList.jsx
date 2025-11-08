import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, onDelete }) {
  if (!todos.length) {
    return <p className="text-center text-muted">No tasks yet</p>;
  }
  return (
    <ul className="list-group">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
      ))}
    </ul>
  );
}
