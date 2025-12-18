import { createContext, useState } from "react";

export const FilterContext = createContext();

export function FilterProvider({ children }) {
  const [filter, setFilter] = useState("all");

  return (
    <FilterContext.Provider
      value={{
        filter: filter,
        setFilter: setFilter,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}
