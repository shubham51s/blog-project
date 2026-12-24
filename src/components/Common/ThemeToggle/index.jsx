import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const currTheme = next;
    setTheme(currTheme);
    document.documentElement.dataset.theme = currTheme;
    localStorage.setItem("theme", currTheme);
  };

  return (
    <button type="button" onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`} className="flex items-center bg-transparent cursor-pointer margin-14 opacity-75 hover:opacity-100" style={{ marginLeft: 0, marginBlock: 0 }}>
      {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
}

export default ThemeToggle;
