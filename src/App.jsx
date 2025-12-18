import { useContext } from "react";
import { ThemeContext } from "./contexts/ThemeContext";

import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";

export default function App() {
  const { theme } = useContext(ThemeContext);

  const pageStyles = {
    padding: 16,
    minHeight: "100vh",
    backgroundColor: theme === "dark" ? "#111" : "#f5f5f5",
    color: theme === "dark" ? "white" : "black",
  };

  return (
    <div style={pageStyles}>
      <h1>Todo App (Context)</h1>

      <ThemeToggleButton />
      <TodoInput />
      <FilterButtons />
      <TodoList />
    </div>
  );
}




