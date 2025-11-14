import './Navbar.css';

export default function Navbar({ onRoute = () => {}, onLogout = () => {} }) {
  return (
    <div className="navbar">

      <div className="nav-left">
        <div className="nav-title">🌸 Meu Planner</div>
        <div className="nav-sub">— Isa Moraes</div>
      </div>

      <div className="nav-links">
        <button className="btn btn-soft" onClick={() => onRoute("dashboard")}>
          Dashboard
        </button>

        <button className="btn btn-pink" onClick={() => onRoute("metas")}>
          Metas
        </button>

        <button className="nav-button-ghost" onClick={onLogout}>
          Sair
        </button>
      </div>

    </div>
  );
}
