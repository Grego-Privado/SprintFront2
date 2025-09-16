import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Nav() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = async () => {
    await logout();
    nav("/login");
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-zinc-950/80 border-b border-white/10 backdrop-blur-md z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3 text-white">
        <div className="font-extrabold text-lg tracking-wide">Futebol Feminino com Zetta</div>
        <ul className="flex items-center gap-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-pink-400 transition">Home</Link></li>
          <li><Link to="/parceiros" className="hover:text-pink-400 transition">Passa a Bola</Link></li>
          <li><Link to="/social" className="hover:text-pink-400 transition">Social</Link></li>
          <li><Link to="/quadras" className="hover:text-pink-400 transition">Quadras</Link></li>
          <li><Link to="/sobre" className="hover:text-pink-400 transition">Sobre</Link></li>


          {user ? (
            <>
              <li className="text-white/70 hidden sm:block">Olá, {user.name.split(" ")[0]}</li>
              <li>
                <button
                  onClick={onLogout}
                  className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-1.5"
                >
                  Sair
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="hover:text-pink-400 transition">Entrar</Link></li>
              <li>
                <Link
                  to="/register"
                  className="rounded-xl bg-pink-600 hover:bg-pink-500 px-3 py-1.5"
                >
                  Cadastrar
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
