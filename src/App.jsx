import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <h1>Todo App (Context)</h1>

      <TodoInput />
      <TodoList />
    </div>
  );
}


