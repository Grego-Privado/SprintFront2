import { useEffect, useMemo, useState } from "react";

export default function Social() {
  const [data, setData] = useState({ title: "Rede de Jogadoras", profiles: [] });
  const [q, setQ] = useState("");        // busca
  const [follow, setFollow] = useState({}); // estado local de "seguir"

  useEffect(() => {
    fetch("/api/social")
      .then(r => r.json())
      .then(setData)
      .catch(() => setData({ title: "Rede de Jogadoras", profiles: [] }));
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return data.profiles;
    return data.profiles.filter(p =>
      [p.name, p.position, p.club, ...(p.tags || [])]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [q, data.profiles]);

  const toggleFollow = (id) => {
    setFollow(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-800 via-fuchsia-700 to-pink-700 opacity-30 -z-10" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Social • Rede de Jogadoras
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-3xl">
            Conecte-se, compartilhe experiências e fortaleça a comunidade do futebol feminino.
          </p>

          {/* Busca */}
          <div className="mt-6">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nome, posição, clube ou tag…"
              className="w-full md:w-1/2 rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>
        </div>
      </section>

      {/* GRID DE PERFIS */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        {filtered.length === 0 ? (
          <div className="text-white/70">Nenhum perfil encontrado.</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="text-white/70 text-sm">
                    {p.position} • {p.club}
                  </p>

                  {p.tags?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-full bg-pink-600/30 border border-pink-400/30"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="mt-3 text-sm text-white/80 leading-relaxed">
                    {p.bio}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <button
                      onClick={() => toggleFollow(p.id)}
                      className={`rounded-xl px-4 py-2 font-semibold ${
                        follow[p.id]
                          ? "bg-zinc-800 border border-white/20"
                          : "bg-pink-600 hover:bg-pink-500"
                      }`}
                    >
                      {follow[p.id] ? "Seguindo ✓" : "Seguir"}
                    </button>

                    <a
                      href="#"
                      className="text-sm text-white/70 hover:text-white transition"
                    >
                      Ver perfil →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
