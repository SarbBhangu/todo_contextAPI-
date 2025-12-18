import { useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useContext(TodoContext);

  if (todos.length === 0) {
    return <p>No todos yet! Add one above.</p>;
  }

  return (
    <ul style={{ paddingLeft: 16 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

