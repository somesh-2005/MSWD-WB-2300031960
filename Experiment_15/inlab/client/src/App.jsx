// Experiment 15 - InLab: Context API for Theme
import React from 'react' 
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();
const UserContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const themes = {
    light: { bg: '#fff', text: '#333', card: '#f5f5f5' },
    dark: { bg: '#1a1a2e', text: '#eee', card: '#16213e' },
    solarized: { bg: '#fdf6e3', text: '#657b83', card: '#eee8d5' },
  };
  return (
    <ThemeContext.Provider value={{ theme, setTheme, styles: themes[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
}

function Header() {
  const { theme, setTheme, styles } = useContext(ThemeContext);
  const { user, setUser } = useContext(UserContext);
  return (
    <header style={{ background: styles.card, padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0, color: styles.text }}>MERN App</h2>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <select value={theme} onChange={e => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="solarized">Solarized</option>
        </select>
        {user ? (
          <><span style={{ color: styles.text }}>👋 {user}</span>
          <button onClick={() => setUser(null)}>Logout</button></>
        ) : (
          <button onClick={() => setUser('Demo User')}>Login</button>
        )}
      </div>
    </header>
  );
}

function Dashboard() {
  const { styles } = useContext(ThemeContext);
  const { user } = useContext(UserContext);
  return (
    <div style={{ padding: '2rem', color: styles.text }}>
      <h1>Experiment 15 - InLab: Context API</h1>
      {user ? <p>✅ Logged in as <strong>{user}</strong></p> : <p>⚠️ Please login</p>}
      <div style={{ background: styles.card, padding: '1rem', borderRadius: '8px' }}>
        <p>This card adapts to the current theme via Context API.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <div>
          <Header />
          <Dashboard />
        </div>
      </UserProvider>
    </ThemeProvider>
  );
}
