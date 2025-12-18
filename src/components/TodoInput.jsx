import { useContext, useState } from "react";
import { TodoContext } from "../contexts/TodoContext";

export default function TodoInput() {
  const { addTodo } = useContext(TodoContext);

  const [text, setText] = useState("");

  function handleAdd() {
    if (text.trim() === "") return;
    addTodo(text);
    setText("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleAdd();
    }
  }

  return (
    <div style={{ marginBottom: 12 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
      />
      <button onClick={handleAdd} style={{ marginLeft: 8 }}>
        Add Todo
      </button>
    </div>
  );
}
