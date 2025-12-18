# Context API

Here I show my experience in designing multiple contexts, implementing providers, consuming context values in components, and handling more involved state updates. You will also explore basic persistence and optimization considerations with Context.

## Objectives 
- Design and implement multiple, independent contexts for different pieces of global state.
- Create and use Context Providers to make state and dispatch functions available throughout the component tree.
- Consume context values and functions in components using the useContext hook.
- Manage complex state (e.g., an array of objects, filter states) using useState or useReducer within context providers.
- Implement features requiring interaction between different contexts (e.g., filtering todos).
- Add a persistence layer to a Context-based application (e.g., using localStorage).
- Understand basic performance considerations when working with Context API.

```
├── src/
│   ├── main.jsx
│   ├── App.jsx
│ 
│   ├── components/
│   │   ├── TodoInput.jsx
│   │   ├── TodoList.jsx
│   │   ├── TodoItem.jsx
│   │   ├── FilterButtons.jsx
│   │   └── ThemeToggleButton.jsx
│
│   ├── contexts/
│   │   ├── AppProviders.jsx
│   │   ├── TodoContext.jsx
│   │   ├── FilterContext.jsx
│   │   └── ThemeContext.jsx
``` 
## How To Run
- npm install
- npm run dev
