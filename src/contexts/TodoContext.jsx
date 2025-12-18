import { createContext, useState } from "react";

export const TodoContext = createContext();
export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);

  function addTodo(todoText) {
    const newTodo = {
      id: Date.now(),       
      text: todoText,       
      completed: false,     
    };

    setTodos(todos.concat(newTodo));
  }

  function toggleTodo(todoId) {
    const updatedTodos = todos.map(function (todo) {
      if (todo.id === todoId) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
  }

  function deleteTodo(todoId) {
    const remainingTodos = todos.filter(function (todo) {
      return todo.id !== todoId;
    });

    setTodos(remainingTodos);
  }

  return (
    <TodoContext.Provider
      value={{
        todos: todos,
        addTodo: addTodo,
        toggleTodo: toggleTodo,
        deleteTodo: deleteTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}


