import { useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";
import { FilterContext } from "../contexts/FilterContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useContext(TodoContext);
  const { filter } = useContext(FilterContext);

  let visibleTodos = todos;

  if (filter === "active") {
    visibleTodos = todos.filter(function (todo) {
      return todo.completed === false;
    });
  }

  if (filter === "completed") {
    visibleTodos = todos.filter(function (todo) {
      return todo.completed === true;
    });
  }

  if (visibleTodos.length === 0) {
    return <p>No todos to show for this filter.</p>;
  }

  return (
    <ul style={{ paddingLeft: 16 }}>
      {visibleTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

