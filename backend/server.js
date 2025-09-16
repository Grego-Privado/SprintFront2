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

/* ====== QUADRAS (MVP) ====== */

// banco em memória
// ---- DADOS MOCK ----
const courts = [
  {
    id: "c1",
    name: "Arena Centro",
    city: "São Paulo",
    address: "Rua 7 de Setembro, 123",
    pricePerHour: 120,
    surface: "Sintética",
    amenities: ["Coberta", "Vestiário", "Estacionamento"],
    photos: ["/quadra1.jpg"],   // coloque quadra1.jpg em frontend/public
    rating: 4.7,
    schedule: { 1:["08:00-22:00"],2:["08:00-22:00"],3:["08:00-22:00"],4:["08:00-22:00"],5:["08:00-23:00"],6:["08:00-23:00"],7:["09:00-20:00"] },
  },
  {
    id: "c2",
    name: "Quadra Vila Norte",
    city: "Rio de Janeiro",
    address: "Av. Atlântica, 500",
    pricePerHour: 90,
    surface: "Society",
    amenities: ["Vestiário"],
    photos: ["/quadra2.jpg"],
    rating: 4.4,
    schedule: { 1:["10:00-22:00"],2:["10:00-22:00"],3:["10:00-22:00"],4:["10:00-22:00"],5:["10:00-23:00"],6:["09:00-23:00"],7:["09:00-21:00"] },
  },
   {
    id: "c3",
    name: "Quadra Mandaqui",
    city: "São Paulo",
    address: "Av. Engenheiro Caetano Alvarez, 430",
    pricePerHour: 90,
    surface: "Society",
    amenities: ["Vestiário, Estacionamento, Society"],
    photos: ["/quadra3.jpg"],
    rating: 4.4,
    schedule: { 1:["10:00-22:00"],2:["10:00-22:00"],3:["10:00-22:00"],4:["10:00-22:00"],5:["10:00-23:00"],6:["09:00-23:00"],7:["09:00-21:00"] },
  },
];

// ---- LISTA / FILTRO ----
app.get("/api/courts", (req, res) => {
  const { q = "", city = "" } = req.query;
  const list = courts.filter(c =>
    (c.name + " " + c.city + " " + c.surface)
      .toLowerCase()
      .includes(String(q).toLowerCase()) &&
    (city ? c.city.toLowerCase() === String(city).toLowerCase() : true)
  );
  res.json(list);
});


const bookings = []; // { id,courtId,userId,date:'YYYY-MM-DD',start:'HH:MM',end:'HH:MM' }

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const overlaps = (a1, a2, b1, b2) => Math.max(a1, b1) < Math.min(a2, b2);

function weekday(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  let n = d.getDay(); // 0=Dom
  return n === 0 ? 7 : n;
}
function isWithinSchedule(court, dateStr, start, end) {
  const day = weekday(dateStr);
  const windows = court.schedule?.[day] || [];
  const s = toMin(start), e = toMin(end);
  return windows.some((w) => {
    const [ws, we] = w.split("-");
    return s >= toMin(ws) && e <= toMin(we);
  });
}

// LISTA/FILTRO
app.get("/api/courts", (req, res) => {
  const { q = "", city = "", date = "" } = req.query;
  let list = courts.filter((c) =>
    (c.name + " " + c.city + " " + c.surface).toLowerCase().includes(String(q).toLowerCase()) &&
    (city ? c.city.toLowerCase() === String(city).toLowerCase() : true)
  );

  // opcional: se vier date, retornamos reservas daquele dia para cada quadra (para o front exibir info)
  const result = list.map((c) => {
    const dayBookings = date
      ? bookings.filter((b) => b.courtId === c.id && b.date === date)
      : [];
    return { ...c, booked: dayBookings };
  });

  res.json(result);
});

// DISPONIBILIDADE do dia (retorna reservas + janelas)
app.get("/api/courts/:id/availability", (req, res) => {
  const { id } = req.params;
  const { date } = req.query;
  const court = courts.find((c) => c.id === id);
  if (!court) return res.status(404).json({ error: "Quadra não encontrada" });
  if (!date) return res.status(400).json({ error: "Informe date=YYYY-MM-DD" });

  const day = weekday(date);
  const schedule = court.schedule?.[day] || [];
  const dayBookings = bookings
    .filter((b) => b.courtId === id && b.date === date)
    .map((b) => ({ start: b.start, end: b.end }));

  res.json({ schedule, bookings: dayBookings });
});

// RESERVA (auth obrigatória)
app.post("/api/bookings", (req, res) => {
  const user = getUserFromToken(req);
  if (!user) return res.status(401).json({ error: "Não autorizado" });

  const { courtId, date, start, end } = req.body || {};
  const court = courts.find((c) => c.id === courtId);
  if (!court) return res.status(404).json({ error: "Quadra não encontrada" });
  if (!date || !start || !end) return res.status(400).json({ error: "Dados inválidos" });

  if (!isWithinSchedule(court, date, start, end)) {
    return res.status(400).json({ error: "Horário fora do expediente da quadra" });
  }

  const s = toMin(start), e = toMin(end);
  const conflicts = bookings.some(
    (b) => b.courtId === courtId && b.date === date && overlaps(s, e, toMin(b.start), toMin(b.end))
  );
  if (conflicts) return res.status(409).json({ error: "Horário já reservado" });

  const booking = { id: randomUUID(), courtId, userId: user.id, date, start, end };
  bookings.push(booking);
  res.json({ ok: true, booking });
});

// minhas reservas
app.get("/api/bookings/my", (req, res) => {
  const user = getUserFromToken(req);
  if (!user) return res.status(401).json({ error: "Não autorizado" });
  res.json(bookings.filter((b) => b.userId === user.id));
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
