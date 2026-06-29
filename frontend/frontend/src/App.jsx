import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <div className="app">
      <header className="navbar">
        <h2>💰 Financial Wellness Assistant</h2>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <Dashboard />
    </div>
  );
}

export default App;