import { useState, useEffect } from "react";
import { fetchTodos, addTodo, deleteTodo } from "../api";

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchTodos();
      setTodos(data.map(item => ({ id: item.id.S, task: item.task.S })));
    } catch (err) {
      console.error("Failed to fetch", err);
    } finally {
      setLoading(false);
    }
  };

  const add = async (task) => {
    await addTodo(task);
    await load();
  };

  const remove = async (id) => {
    await deleteTodo(id);
    await load();
  };

  useEffect(() => {
    load();
  }, []);

  return { todos, loading, add, remove };
}
