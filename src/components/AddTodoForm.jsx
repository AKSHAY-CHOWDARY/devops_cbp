import React, { useState } from "react";

export default function AddTodoForm({ onAdd }) {
  const [task, setTask] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = task.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTask("");
  };

  return (
    <form className="my-3" onSubmit={handleAdd}>
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Enter new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="btn btn-success" type="submit">
          Add
        </button>
      </div>
    </form>
  );
}
