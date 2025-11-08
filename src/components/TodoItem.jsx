import React from "react";

export default function TodoItem({ todo, onDelete }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <span>{todo.task}</span>
      <button
        className="btn btn-danger btn-sm"
        onClick={() => onDelete(todo.id)}
      >
        Delete
      </button>
    </li>
  );
}
