import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function salir() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav className="border-b bg-white px-5 py-3">
      <div className="flex items-center justify-between">
        <Link to="/dashboard" className="font-bold">
          TechStore
        </Link>

        <div className="flex gap-4 text-sm">
          <Link to="/dashboard">Productos</Link>
          <Link to="/products/new">Nuevo</Link>
          <button onClick={salir}>Salir</button>
        </div>
      </div>
    </nav>
  );
}
