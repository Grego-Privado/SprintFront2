export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-zinc-950/80 border-t border-white/10 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between text-sm text-white/70">
        <p>© 2025 ZettaSocialClube. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-pink-400 transition">Instagram</a>
          <a href="#" className="hover:text-pink-400 transition">Twitter</a>
          <a href="#" className="hover:text-pink-400 transition">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
