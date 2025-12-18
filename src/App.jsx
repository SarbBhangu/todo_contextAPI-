import { useContext, useState } from "react";
import { TodoContext } from "./contexts/TodoContext";

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useContext(TodoContext);
  const [text, setText] = useState("");

  function handleAdd() {
    if (text.trim() === "") return;
    addTodo(text);
    setText("");
  }

  return (
    <div style={{ padding: 16 }}>
      <h1>TodoContext Test</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a todo..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>{" "}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

