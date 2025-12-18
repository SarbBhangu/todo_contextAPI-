import { useContext } from "react";
import { FilterContext } from "../contexts/FilterContext";

export default function FilterButtons() {
  const { filter, setFilter } = useContext(FilterContext);

  return (
    <div style={{ marginBottom: 12 }}>
      <button
        onClick={() => setFilter("all")}
        disabled={filter === "all"}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        disabled={filter === "active"}
        style={{ marginLeft: 8 }}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
        style={{ marginLeft: 8 }}
      >
        Completed
      </button>
    </div>
  );
}
