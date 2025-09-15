import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!r.ok) throw new Error((await r.json()).error || "Falha no cadastro");
      const data = await r.json(); // já retorna token+user
      login(data);
      nav("/", { replace: true });
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div className="min-h-[70vh] grid place-items-center text-white">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-6"
      >
        <h1 className="text-2xl font-bold mb-4">Criar conta</h1>
        {err && <p className="mb-3 text-sm text-red-300">{err}</p>}
        <label className="block text-sm mb-1">Nome</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 rounded-xl bg-white/10 border border-white/10 px-3 py-2 outline-none focus:border-pink-400"
          required
        />
        <label className="block text-sm mb-1">E-mail</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 rounded-xl bg-white/10 border border-white/10 px-3 py-2 outline-none focus:border-pink-400"
          type="email"
          required
        />
        <label className="block text-sm mb-1">Senha</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 rounded-xl bg-white/10 border border-white/10 px-3 py-2 outline-none focus:border-pink-400"
          type="password"
          required
        />
        <button className="w-full rounded-xl bg-pink-600 hover:bg-pink-500 py-2 font-semibold">
          Cadastrar
        </button>
      </form>
    </div>
  );
}
