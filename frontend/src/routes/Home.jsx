import { useEffect, useRef, useState } from "react";

/* ===== Carrossel com drag + scroll-snap (sem libs) ===== */
function DragCarousel({ items = [] }) {
  const trackRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  const onDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    isDown.current = true;
    startX.current = (e.touches?.[0]?.pageX ?? e.pageX) - el.offsetLeft;
    startScroll.current = el.scrollLeft;
    el.classList.add("cursor-grabbing");
  };
  const onUp = () => {
    isDown.current = false;
    trackRef.current?.classList.remove("cursor-grabbing");
  };
  const onMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const el = trackRef.current;
    const x = (e.touches?.[0]?.pageX ?? e.pageX) - el.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    el.scrollLeft = startScroll.current - walk;
  };

  const scrollByCard = (dir = 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".card");
    const step = card ? card.clientWidth + 16 : 320;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  if (!items.length) return null;

  return (
    <div className="relative">
      <button
        onClick={() => scrollByCard(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/40 text-white px-3 py-2 backdrop-blur hover:bg-black/60"
        aria-label="Anterior"
      >
        ‹
      </button>

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory px-1 pb-2 cursor-grab select-none"
        onMouseDown={onDown}
        onMouseUp={onUp}
        onMouseLeave={onUp}
        onMouseMove={onMove}
        onTouchStart={onDown}
        onTouchEnd={onUp}
        onTouchMove={onMove}
      >
        {items.map((it) => (
          <a
            key={it.id ?? it.title}
            href={it.link || "#"}
            className="card snap-start shrink-0 w-[85%] sm:w-[420px] md:w-[520px] rounded-2xl overflow-hidden bg-zinc-900/60 border border-white/10 hover:border-white/20 hover:-translate-y-0.5 transition"
          >
            <div className="relative h-56 md:h-72 overflow-hidden">
              <img
                src={it.img}
                alt={it.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              {it.tag && (
                <span className="absolute left-3 top-3 text-xs uppercase tracking-wide bg-pink-600 text-white px-2 py-1 rounded-full">
                  {it.tag}
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-lg md:text-xl font-semibold text-white">
                {it.title}
              </h3>
            </div>
          </a>
        ))}
      </div>

      <button
        onClick={() => scrollByCard(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/40 text-white px-3 py-2 backdrop-blur hover:bg-black/60"
        aria-label="Próximo"
      >
        ›
      </button>
    </div>
  );
}

/* ================== HOME ================== */
export default function Home() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ok | error

  useEffect(() => {
    let alive = true;
    fetch("/api/home")
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        setData(d);
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
    return () => { alive = false; };
  }, []);

  if (status === "loading") {
    return (
      <main className="min-h-[60vh] grid place-items-center">
        <p className="animate-pulse text-white/80">Carregando…</p>
      </main>
    );
  }

  if (status === "error" || !data) {
    return (
      <main className="min-h-[60vh] grid place-items-center">
        <p className="text-red-300">Não foi possível carregar os destaques.</p>
      </main>
    );
  }

  const { hero, highlights = [], stats = [] } = data;

  return (
    <div className="text-white">
      {/* HERO */}
<section className="relative overflow-hidden">
  {/* fundo borrado */}
  <div className="absolute inset-0 z-0">
    <img
      src="/fundo.jpg"
      alt=""
      className="h-full w-full object-cover blur-md md:blur-sm scale-100 brightness-100
                 pointer-events-none select-none"
      draggable="false"
    />
    {/* véu para legibilidade */}
    <div className="absolute inset-0 bg-black/30" />
  </div>

  {/* conteúdo */}
  <div className="relative z-10 max-w-6xl mx-auto px-4 py-24">
    <div className="max-w-2xl">
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
        {hero?.title ?? "Futebol Feminino"}
      </h1>
      <p className="mt-4 text-lg md:text-xl text-white/80">
        {hero?.subtitle ?? "Destaques e notícias do futebol feminino."}
      </p>
      {hero?.cta?.label && (
        <a
          href={hero.cta.href ?? "#destaques"}
          className="inline-flex mt-8 rounded-xl bg-pink-600 hover:bg-pink-500 px-6 py-3 font-semibold"
        >
          {hero.cta.label}
        </a>
      )}
    </div>

    {!!stats.length && (
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
          >
            <div className="text-2xl md:text-3xl font-bold">{s.value}</div>
            <div className="text-white/70 text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    )}
  </div>

  {/* transição suave para os destaques */}
  <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-zinc-950 z-10" />
</section>

      {/* CARROSSEL */}
      <section id="destaques" className="max-w-6xl mx-auto px-4 py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Destaques recentes</h2>
            <p className="text-white/70">Arraste para o lado ou use as setas.</p>
          </div>
        </div>
        <DragCarousel items={highlights} />
      </section>

      {/* CTA final */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="rounded-3xl bg-gradient-to-r from-fuchsia-700 to-pink-600 p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold">Apoie o futebol feminino</h3>
          <p className="mt-2 text-white/90 max-w-2xl">
            Participe, compartilhe histórias e ajude a dar visibilidade às atletas.
            Em breve: calendário de jogos, estatísticas e muito mais.
          </p>
          <a
            href="#"
            className="inline-flex mt-6 rounded-xl bg-black/20 hover:bg-black/30 px-5 py-3 font-semibold"
          >
            Quero saber mais
          </a>
        </div>
      </section>
    </div>
  );
}
