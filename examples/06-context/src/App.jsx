import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
    </button>
  );
}

function PreviewCard() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div
      className="card"
      style={{
        background: isDark ? '#0f172a' : '#f8fafc',
        color: isDark ? '#f8fafc' : '#0f172a',
      }}
    >
      <p>Active theme from Context: <strong>{theme}</strong></p>
      <ThemeToggle />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <main>
        <h1>Context API</h1>
        <PreviewCard />
      </main>
    </ThemeContext.Provider>
  );
}
