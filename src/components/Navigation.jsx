import { Link, useLocation } from "react-router-dom";

export default function Navigation() {
  const { pathname } = useLocation();

  const active = "text-pink-600 font-semibold";
  const normal = "text-gray-600 hover:text-pink-500";

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex gap-6 border-b border-pink-100">
      <Link className={pathname === "/" ? active : normal} to="/">
        Dashboard
      </Link>

      <Link className={pathname === "/metas" ? active : normal} to="/metas">
        Metas
      </Link>

      <Link
        className={pathname === "/faculdades" ? active : normal}
        to="/faculdades"
      >
        Faculdades
      </Link>

      <Link
        className={pathname === "/devocional" ? active : normal}
        to="/devocional"
      >
        Devocional
      </Link>
    </nav>
  );
}