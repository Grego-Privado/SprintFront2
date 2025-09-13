export default function Sobre() {
  return (
    <div className="text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-700 via-fuchsia-800 to-violet-900 opacity-30 -z-10" />
        <div className="relative max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Sobre Nós
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80">
            Somos um site dedicado a aumentar a <strong>publicidade</strong> e a{" "}
            <strong>motivação</strong> no futebol feminino.  
            Este projeto é feito em parceria com a empresa{" "}
            <span className="text-pink-400 font-semibold">Passa a Bola</span>,  
            acreditando que juntas podemos impulsionar o crescimento do esporte
            e dar mais visibilidade às atletas.
          </p>
        </div>
      </section>

      {/* BLOCO EXTRA */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="rounded-3xl bg-white/5 border border-white/10 p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Nossa Missão
          </h2>
          <p className="text-white/80 leading-relaxed">
            Inspirar, divulgar e fortalecer o futebol feminino, criando uma
            comunidade que apoia, compartilha histórias e celebra as conquistas
            das jogadoras em todos os níveis.
          </p>
        </div>
      </section>
    </div>
  );
}
