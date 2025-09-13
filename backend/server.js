import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/** === DADOS(Home) === */
const homeData = {
  hero: {
    title: "Futebol Feminino com Zetta",
    subtitle:
      "Notícias, destaques e histórias que impulsionam o jogo delas. Acompanhe o crescimento do futebol feminino no Brasil e no mundo.",
    cta: { label: "Explorar Destaques", href: "#destaques" },
    cover:
      "https://images.unsplash.com/photo-1594385208976-5a0d6f6f0d97?q=80&w=1600&auto=format&fit=crop"
  },
  highlights: [
    {
      id: 1,
      title: "Campeonato Brasileiro — Rodada eletrizante",
      img: "/imagem1.jpg",
      tag: "BR Feminino",
      link: "#"
    },
    {
      id: 2,
      title: "Seleção: Amistoso com casa cheia",
      img: "/estadio.jpg",
      tag: "Seleção",
      link: "#"
    },
    {
      id: 3,
      title: "Base forte, futuro brilhante",
      img: "/base.jpg",
      tag: "Categorias de Base",
      link: "#"
    },
    {
      id: 4,
      title: "Clássico definido nos acréscimos",
      img: "/classico.jpg",
      tag: "Clássico",
      link: "#"
    },
    {
      id: 5,
      title: "Transmissão completa",
      img: "/radio.jpg",
      tag: "Ao Vivo",
      link: "#"
    }
  ],
  stats: [
    { label: "Clubes Ativos", value: 86 },
    { label: "Atletas Profissionais", value: "2.4k" },
    { label: "Competições/ano", value: 34 },
    { label: "Público Médio", value: "12k" }
  ]
};

// ping
app.get("/api/hello", (_req, res) => {
  res.json({ ok: true, msg: "Backend online!" });
});

// dados da Home
app.get("/api/home", (_req, res) => {
  res.json(homeData);
});

// (ganchos p/ futuras páginas)
app.get("/api/social", (_req, res) => {
  res.json({
    title: "Rede de Jogadoras",
    profiles: [
      {
        id: 1,
        name: "Ana Souza",
        position: "Atacante",
        club: "Passa a Bola FC",
        photo: "/ana.jpg", // coloque esse arquivo em frontend/public/ana.jpg
        tags: ["Velocidade", "Finalização"],
        bio: "Atacante de profundidade, destaque nas últimas temporadas."
      },
      {
        id: 2,
        name: "Bruna Lima",
        position: "Meia",
        club: "Estrelas do Sul",
        photo: "/bruna.jpg",
        tags: ["Visão de jogo", "Assistências"],
        bio: "Meia criativa, especialista em passes decisivos."
      },
      {
        id: 3,
        name: "Camila Rocha",
        position: "Zagueira",
        club: "UniFem",
        photo: "/camila.jpg",
        tags: ["Força", "Desarme"],
        bio: "Líder de defesa, ótima no jogo aéreo."
      },
      {
        id: 4,
        name: "Daniela Pires",
        position: "Goleira",
        club: "Aurora",
        photo: "/daniela.jpg",
        tags: ["Reflexo", "Saída de bola"],
        bio: "Defesas difíceis e reposição rápida."
      }
    ]
  });
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));
