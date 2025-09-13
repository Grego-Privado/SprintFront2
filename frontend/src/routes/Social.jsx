export default function Social() {
  return (
    <div className="text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-800 via-fuchsia-700 to-pink-700 opacity-30 -z-10" />
        <div className="relative max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Social • Rede de Jogadoras
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80">
            Um espaço de <strong>interação</strong> e <strong>comunidade</strong>{" "}
            para jogadoras, fãs e apoiadores do futebol feminino.  
            Aqui você pode compartilhar experiências, motivar outras atletas e
            se conectar com a rede do esporte.
          </p>
        </div>
      </section>

      {/* BLOCO DE INTERAÇÃO (futuro) */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Postagens</h3>
          <p className="text-sm text-white/70">
            Compartilhe histórias, fotos de jogos e conquistas.
          </p>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Conexões</h3>
          <p className="text-sm text-white/70">
            Interaja com jogadoras, clubes e fãs do futebol feminino.
          </p>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Eventos</h3>
          <p className="text-sm text-white/70">
            Descubra torneios, treinos e iniciativas que apoiam o esporte.
          </p>
        </div>
      </section>
    </div>
  );
}
