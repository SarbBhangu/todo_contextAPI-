import { useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo } = useContext(TodoContext);

  return (
    <li style={{ marginBottom: 8 }}>
      <span
        onClick={() => toggleTodo(todo.id)}
        style={{
          cursor: "pointer",
          textDecoration: todo.completed ? "line-through" : "none",
          marginRight: 10,
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
}
