import { useEffect, useState } from "react";

export default function App() {
  const [msg, setMsg] = useState("carregando...");

  useEffect(() => {
    // chamando /api direto
    fetch("/api/hello")
      .then(r => r.json())
      .then(d => setMsg(d.msg))
      .catch(() => setMsg("Erro ao falar com o backend"));
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, Arial", padding: 24 }}>
      <h1>Social</h1>
      <p>Status da API: <strong>{msg}</strong></p>
    </main>
  );
}
