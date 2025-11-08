export const API_URL = "https://pb51sr5oqj.execute-api.ap-south-2.amazonaws.com/dev/todos";

export async function fetchTodos() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addTodo(task) {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task })
  });
}

export async function deleteTodo(id) {
  await fetch(API_URL, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  });
}
