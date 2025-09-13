import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-zinc-950/80 border-b border-white/10 backdrop-blur-md z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3 text-white">
        <div className="font-extrabold text-lg tracking-wide">ZettaSocialClube      Futebol Feminino</div>
        <ul className="flex gap-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-pink-400 transition">Home</Link></li>
          <li><Link to="/sobre" className="hover:text-pink-400 transition">Sobre</Link></li>
          <li><Link to="/social" className="hover:text-pink-400 transition">Social</Link></li>
        </ul>
      </nav>
    </header>
  );
}
