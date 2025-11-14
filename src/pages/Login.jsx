import { useState } from "react";
import './Login.css';

export default function Login({ onLogin }) {
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (password === "1234") {
      onLogin();
    } else {
      alert("Senha incorreta!");
    }
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      <h2>Acessar Planner</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="password"
          placeholder="Digite a senha..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "var(--radius)",
            border: "1px solid var(--lavender)",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            background: "var(--lavender)",
            color: "white",
            border: "none",
            borderRadius: "var(--radius)",
            cursor: "pointer",
            fontWeight: 600,
            boxShadow: "var(--shadow)",
          }}
        >
          Entrar
        </button>
      </form>
    </div>
  );
}