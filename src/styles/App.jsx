import { useState } from "react";
import Dashboard from "../pages/Dashboard";
import Metas from "../pages/Metas";
import Devocional from "../pages/Devocional";
import Faculdade from "../pages/Faculdade";
import Login from "../pages/Login";
import Navbar from "../components/Navbar";
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard"); // página inicial após login

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage("dashboard"); // resetar página para inicial
  };

  const navigateTo = (p) => setPage(p);

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      <Navbar onRoute={navigateTo} onLogout={handleLogout} />

      {page === "dashboard" && <Dashboard onNavigate={navigateTo} onLogout={handleLogout} />}
      {page === "metas" && <Metas onNavigate={navigateTo} onLogout={handleLogout} />}
      {page === "devocional" && <Devocional onNavigate={navigateTo} onLogout={handleLogout} />}
      {page === "faculdade" && <Faculdade onNavigate={navigateTo} onLogout={handleLogout} />}
    </>
  );
}
