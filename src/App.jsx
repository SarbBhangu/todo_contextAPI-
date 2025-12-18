import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <h1>Todo App (Context)</h1>

      <ThemeToggleButton />
      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}



