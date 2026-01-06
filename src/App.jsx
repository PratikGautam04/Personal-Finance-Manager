import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Summary from "./pages/Summary";
import Settings from "./pages/Settings";

import {
  getCurrentUser,
  logoutUser
} from "./utils/auth.jsx";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(getCurrentUser());

  // 🌗 theme
  const [theme, setTheme] = useState(
    () => localStorage.getItem("pf_theme") || "light"
  );

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("pf_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  // 🔐 Auth screens
  if (!user) {
    return page === "login" ? (
      <Login onLogin={() => setUser(getCurrentUser())} onSwitch={setPage} />
    ) : (
      <Register onSwitch={setPage} />
    );
  }

  // 📊 App after login
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard (Home) */}
        <Route
          path="/"
          element={
            <Dashboard
              user={user}
              theme={theme}
              toggleTheme={toggleTheme}
              onLogout={() => {
                logoutUser();
                setUser(null);
                setPage("login");
              }}
            />
          }
        />

        {/* Summary Page */}
        <Route
          path="/summary"
          element={<Summary />}
        />

        {/* Settings Page */}
        <Route
          path="/settings"
          element={
            <Settings
              theme={theme}
              toggleTheme={toggleTheme}
            />
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
