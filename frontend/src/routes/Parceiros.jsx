import { useEffect, useState } from "react";

export default function Parceiros() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch("/api/parceiros")
      .then(r => r.json())
      .then(d => { setData(d); setStatus("ok"); })
      .catch(() => setStatus("error"));
  }, []);

  if (status === "loading") {
    return <div className="min-h-[50vh] grid place-items-center text-white/80">Carregando…</div>;
  }
  if (status === "error" || !data) {
    return <div className="min-h-[50vh] grid place-items-center text-red-300">Não foi possível carregar.</div>;
  }

  const { org, people = [], gallery = [] } = data;

  return (
    <div className="text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/fundo.jpg"
            alt=""
            className="h-full w-full object-cover blur-lg md:blur-sd brightness-75 scale-110 pointer-events-none select-none"
            draggable="false"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 md:py-24">
          <div className="flex items-center gap-4">
            {org?.logo && (
              <img src={org.logo} alt={org.name} className="w-14 h-14 rounded-xl object-cover border border-white/10" />
            )}
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold">{org?.name ?? "Parceiros"}</h1>
              <p className="text-white/80">
                {org?.bio}
                {org?.instagram && (
                  <>
                    {" "}
                    • <a href={org.instagram} target="_blank" className="text-pink-400 hover:text-pink-300">Siga no Instagram</a>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-zinc-950 z-10" />
      </section>

      {/* Pessoas */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Quem faz acontecer</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {people.map(p => (
            <article key={p.id} className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition">
              <div className="h-56 w-full overflow-hidden">
                <img src={p.photo || "/placeholder.jpg"} alt={p.name} className="h-full w-full object-cover" style={{ objectPosition: p.focus || "50% 30%" }} loading="lazy" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-white/70 text-sm">{p.role}</p>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">{p.bio}</p>

                <div className="mt-4">
                  {p.instagram && (
                    <a
                      href={p.instagram}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-xl bg-pink-600 hover:bg-pink-500 px-4 py-2 font-semibold"
                    >
                      Instagram
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Galeria  */}
      {gallery.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Momentos</h2>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
            {gallery.map((g, i) => (
              <div key={i} className="aspect-video rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <img src={g} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
