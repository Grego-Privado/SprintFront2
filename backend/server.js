import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/** === DADOS MOCKADOS (Home) ===
 * Você pode depois trocar por banco ou CMS.
 * Usei imagens do Unsplash (livres) só para demo.
 */
const homeData = {
  hero: {
    title: "Futebol Feminino em Alta",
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
      img: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=1200&auto=format&fit=crop",
      tag: "BR Feminino",
      link: "#"
    },
    {
      id: 2,
      title: "Seleção: Amistoso com casa cheia",
      img: "https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=1200&auto=format&fit=crop",
      tag: "Seleção",
      link: "#"
    },
    {
      id: 3,
      title: "Base forte, futuro brilhante",
      img: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1200&auto=format&fit=crop",
      tag: "Categorias de Base",
      link: "#"
    },
    {
      id: 4,
      title: "Clássico definido nos acréscimos",
      img: "https://images.unsplash.com/photo-1526676037777-05a232554f38?q=80&w=1200&auto=format&fit=crop",
      tag: "Clássico",
      link: "#"
    },
    {
      id: 5,
      title: "Estruturas e investimentos em 2025",
      img: "https://images.unsplash.com/photo-1547347298-4074fc3086f0?q=80&w=1200&auto=format&fit=crop",
      tag: "Gestão",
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
app.get("/api/sobre", (_req, res) => {
  res.json({
    title: "Sobre o Projeto",
    body:
      "Conteúdo sobre missão, visão, equipe e a importância do futebol feminino. (Mock — você preencherá depois.)"
  });
});

app.get("/api/social", (_req, res) => {
  res.json({
    title: "Redes & Comunidade",
    links: [
      { label: "Instagram", url: "#" },
      { label: "Twitter/X", url: "#" },
      { label: "YouTube", url: "#" }
    ]
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));
