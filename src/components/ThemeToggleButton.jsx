import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const buttonText = theme === "dark" ? "Switch to Light" : "Switch to Dark";

  return (
    <button onClick={toggleTheme} style={{ marginBottom: 12 }}>
      {buttonText}
    </button>
  );
}
