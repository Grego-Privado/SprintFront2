// backend/server.js
import express from "express";
import cors from "cors";
import { randomUUID, createHash } from "node:crypto";

// 1) cria app e middlewares
const app = express();
app.use(cors());
app.use(express.json());

// 2) "banco" em memória + helpers
const db = { users: [], sessions: new Map() };
const hash = (s) => createHash("sha256").update(String(s)).digest("hex");

const getToken = (req) => {
  const h = req.headers.authorization || "";
  return h.startsWith("Bearer ") ? h.slice(7) : null;
};

const getUserFromToken = (req) => {
  const t = getToken(req);
  if (!t) return null;
  const userId = db.sessions.get(t);
  if (!userId) return null;
  return db.users.find((u) => u.id === userId) || null;
};

// 3) DADOS (Home) — mantendo as imagens como estão
const homeData = {
  hero: {
    title: "Futebol Feminino com Zetta",
    subtitle:
      "Notícias, destaques e histórias que impulsionam o jogo delas. Acompanhe o crescimento do futebol feminino no Brasil e no mundo.",
    cta: { label: "Explorar Destaques", href: "#destaques" },
    cover:
      "https://images.unsplash.com/photo-1594385208976-5a0d6f6f0d97?q=80&w=1600&auto=format&fit=crop",
  },
  highlights: [
    {
      id: 1,
      title: "Campeonato Brasileiro — Rodada eletrizante",
      img: "/imagem1.jpg",
      tag: "BR Feminino",
      link: "#",
    },
    {
      id: 2,
      title: "Seleção: Amistoso com casa cheia",
      img: "/estadio.jpg",
      tag: "Seleção",
      link: "#",
    },
    {
      id: 3,
      title: "Base forte, futuro brilhante",
      img: "/base.jpg",
      tag: "Categorias de Base",
      link: "#",
    },
    {
      id: 4,
      title: "Clássico definido nos acréscimos",
      img: "/classico.jpg",
      tag: "Clássico",
      link: "#",
    },
    {
      id: 5,
      title: "Transmissão completa",
      img: "/radio.jpg",
      tag: "Ao Vivo",
      link: "#",
    },
  ],
  stats: [
    { label: "Clubes Ativos", value: 86 },
    { label: "Atletas Profissionais", value: "2.4k" },
    { label: "Competições/ano", value: 34 },
    { label: "Público Médio", value: "12k" },
  ],
};

// 4) Rotas públicas
app.get("/api/hello", (_req, res) => {
  res.json({ ok: true, msg: "Backend online!" });
});

app.get("/api/home", (_req, res) => {
  res.json(homeData);
});

//sobre
app.get("/api/sobre", (_req, res) => {
  res.json({
    title: "Sobre o Projeto",
    body:
      "Somos um site dedicado a aumentar a publicidade e motivar o futebol feminino em parceria com a Passa a Bola.",
  });
});

app.get("/api/social", (_req, res) => {
  res.json({
    title: "Rede de Jogadoras",
    profiles: [
      {
        id: 1,
        name: "Ana Souza",
        position: "Atacante",
        club: "Passa a Bola FC",
        photo: "/ana.jpg",
        tags: ["Velocidade", "Finalização"],
        bio: "Atacante de profundidade, destaque nas últimas temporadas.",
      },
      {
        id: 2,
        name: "Bruna Lima",
        position: "Meia",
        club: "Estrelas do Sul",
        photo: "/bruna.jpg",
        tags: ["Visão de jogo", "Assistências"],
        bio: "Meia criativa, especialista em passes decisivos.",
      },
      {
        id: 3,
        name: "Camila Rocha",
        position: "Zagueira",
        club: "UniFem",
        photo: "/camila.jpg",
        tags: ["Força", "Desarme"],
        bio: "Líder de defesa, ótima no jogo aéreo.",
      },
      {
        id: 4,
        name: "Daniela Pires",
        position: "Goleira",
        club: "Aurora",
        photo: "/daniela.jpg",
        tags: ["Reflexo", "Saída de bola"],
        bio: "Defesas difíceis e reposição rápida.",
      },
    ],
  });
});

app.get("/api/parceiros", (_req, res) => {
  res.json({
    org: {
      name: "Passa a Bola",
      handle: "@passaabola",
      instagram: "https://instagram.com/passaabola",
      bio: "Projeto que impulsiona a visibilidade do futebol feminino.",
      logo: "/passaabola.jpg"
    },
    people: [
      { id: 1, name: "Luana Maluf", role: "Co-fundadora", instagram: "https://instagram.com/luanamaluf", photo: "/luana.png", focus: "50% 25%", bio: "não sou influencer, sou comentarista @tvglobo" },
      { id: 2, name: "Ale Xavier", role: "Co-fundadora", instagram: "https://instagram.com/alexavier", photo: "/ale.jpg", focus: "50% 25%", bio: "futebol ⚽️ e família 🏳️‍🌈, tô no @paramountplus" }
    ],
    gallery: []
  });
});

// 5) Auth
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Preencha nome, email e senha." });
  }
  if (db.users.some((u) => u.email === email)) {
    return res.status(409).json({ error: "E-mail já cadastrado." });
  }
  const user = { id: randomUUID(), name, email, passHash: hash(password) };
  db.users.push(user);

  const token = randomUUID();
  db.sessions.set(token, user.id);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = db.users.find((u) => u.email === email);
  if (!user || user.passHash !== hash(password)) {
    return res.status(401).json({ error: "Credenciais inválidas." });
  }
  const token = randomUUID();
  db.sessions.set(token, user.id);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.get("/api/auth/me", (req, res) => {
  const user = getUserFromToken(req);
  if (!user) return res.status(401).json({ error: "Não autorizado." });
  res.json({ id: user.id, name: user.name, email: user.email });
});

app.post("/api/auth/logout", (req, res) => {
  const t = getToken(req);
  if (t) db.sessions.delete(t);
  res.json({ ok: true });
});

// 6) Middleware de erro (depois das rotas)
app.use((err, _req, res, _next) => {
  console.error("[ERR]", err);
  if (res.headersSent) return;
  res.status(500).json({ error: "Erro interno do servidor" });
});

// 7) Start
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));
