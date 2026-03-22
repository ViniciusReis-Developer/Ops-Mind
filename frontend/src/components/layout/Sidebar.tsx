import { NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-200 hover:bg-slate-700"
    }`;

  
return (
    <aside className="w-64 bg-slate-800 p-4 text-white">
      <nav className="flex flex-col gap-2">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        {user?.role === "admin" && (
          <>
            <NavLink to="/users" className={linkClass}>
              Usuários
            </NavLink>
            <NavLink to="/teams" className={linkClass}>
              Equipes
            </NavLink>
            <NavLink to="/categories" className={linkClass}>
              Categorias
            </NavLink>
            <NavLink to="/tickets" className={linkClass}>
              Chamados
            </NavLink>
          </>
        )}

        {user?.role === "analista" && (
          <NavLink to="/tickets" className={linkClass}>
            Chamados
          </NavLink>
        )}

        {user?.role === "solicitante" && (
          <>
            <NavLink to="/my-tickets" className={linkClass}>
              Meus Chamados
            </NavLink>
            <NavLink to="/create-ticket" className={linkClass}>
              Abrir Chamado
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}