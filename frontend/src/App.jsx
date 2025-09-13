import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./routes/Home";
import Sobre from "./routes/Sobre";
import Social from "./routes/Social";

export default function App() {
  return (
    <div className="pt-[60px] pb-[60px] bg-zinc-950 min-h-screen text-white">
      <Nav />
      <main className="max-w-6xl mx-auto px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/social" element={<Social />} />
          <Route path="*" element={<div className="py-10">Página não encontrada</div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
