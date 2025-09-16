import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./routes/Home";
import Sobre from "./routes/Sobre";
import Social from "./routes/Social";
import Login from "./routes/Login";
import Register from "./routes/Register";
import ProtectedRoute from "./auth/ProtectedRoute";
import Parceiros from "./routes/Parceiros";
import Quadras from "./routes/Quadras";

export default function App() {
  return (
    <div className="pt-[60px] pb-[60px] bg-zinc-950 min-h-screen text-white">
      <Nav />
      <main className="px-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protegido: Home  */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Livre por enquanto */}
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/social" element={<Social />} />
          <Route path="/parceiros" element={<Parceiros />} />
          <Route path="/quadras" element={<Quadras />} />

          <Route path="*" element={<div className="py-10">Página não encontrada</div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

