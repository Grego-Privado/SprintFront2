import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth/AuthContext";

const todayISO = () => new Date().toISOString().slice(0, 10);
const hours = Array.from({ length: 15 }, (_, i) => `${(8 + i).toString().padStart(2,"0")}:00`); // 08:00–22:00

export default function Quadras() {
  const { token } = useAuth();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState(todayISO());
  const [list, setList] = useState([]);
  const [sel, setSel] = useState(null); // quadra selecionada (para modal)
  const [avail, setAvail] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({ q, city, date });
    fetch(`/api/courts?${params.toString()}`).then(r=>r.json()).then(setList);
  }, [q, city, date]);

  const cities = useMemo(() => [...new Set(list.map(c => c.city))], [list]);

  const openAvail = async (court) => {
    setSel(court);
    setMsg("");
    const r = await fetch(`/api/courts/${court.id}/availability?date=${date}`);
    const data = await r.json();
    setAvail(data);
  };

  const isBooked = (start, end) => {
    if (!avail) return false;
    const toMin = (hh) => hh.split(":").map(Number)[0]*60;
    return avail.bookings?.some(b =>
      Math.max(toMin(start), toMin(b.start)) < Math.min(toMin(end), toMin(b.end))
    );
  };

  const isInsideSchedule = (start, end) => {
    if (!avail) return false;
    const toMin = (t) => {
      const [h,m] = t.split(":"); return (+h)*60 + (+m||0);
    };
    const s = toMin(start), e = toMin(end);
    return (avail.schedule || []).some(w => {
      const [ws,we] = w.split("-");
      return s >= toMin(ws) && e <= toMin(we);
    });
  };

  const book = async (start) => {
    if (!token) { setMsg("Faça login para reservar."); return; }
    const endH = String(parseInt(start.slice(0,2)) + 1).padStart(2,"0") + ":00"; // 1h
    if (!isInsideSchedule(start, endH)) { setMsg("Fora do expediente."); return; }
    if (isBooked(start, endH)) { setMsg("Já reservado."); return; }

    const r = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ courtId: sel.id, date, start, end: endH })
    });
    const d = await r.json().catch(() => null);
    if (!r.ok) { setMsg(d?.error || "Erro ao reservar"); return; }

    setMsg("Reserva confirmada!");
    // atualiza disponibilidade
    openAvail(sel);
  };

  return (
    <div className="text-white">
      {/* Filtro */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-extrabold mb-4">Quadras disponíveis</h1>
        <div className="flex flex-wrap gap-3">
          <input
            value={q} onChange={(e)=>setQ(e.target.value)}
            placeholder="Buscar por nome/superfície…"
            className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 outline-none focus:border-pink-400"
          />
          <select
            value={city} onChange={(e)=>setCity(e.target.value)}
            className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 outline-none focus:border-pink-400"
          >
            <option value="">Todas as cidades</option>
            {cities.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
            <input
              type="date" value={date} onChange={(e)=>setDate(e.target.value)}
              className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 outline-none focus:border-pink-400"
            />
        </div>
      </section>

      {/* Lista */}
      <section className="max-w-6xl mx-auto px-4 pb-16 grid gap-6 md:grid-cols-2">
        {list.map(c => (
          <article key={c.id} className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition">
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              <img src={c.photos?.[0] || "/quadra1.jpg"} alt={c.name}
                   className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold">{c.name}</h3>
              <p className="text-white/70 text-sm">{c.address} • {c.city}</p>
              <p className="mt-1 text-white/80 text-sm">{c.surface} • {c.amenities?.join(", ")}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="font-semibold">R$ {c.pricePerHour}/h</div>
                <button
                  onClick={()=>openAvail(c)}
                  className="rounded-xl bg-pink-600 hover:bg-pink-500 px-4 py-2 font-semibold"
                >
                  Ver horários
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Modal simples */}
      {sel && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50">
          <div className="w-[min(90vw,700px)] rounded-2xl bg-zinc-900 border border-white/10 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Reservar — {sel.name} ({date})</h2>
              <button onClick={()=>{setSel(null); setAvail(null); setMsg("");}}
                      className="px-2 py-1 rounded bg-white/10 hover:bg-white/20">Fechar</button>
            </div>

            {!avail ? (
              <div className="py-6 text-white/70">Carregando disponibilidade…</div>
            ) : (
              <>
                <p className="text-white/70 text-sm mt-2">Escolha um horário (1h):</p>
                <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {hours.map(h => {
                    const endH = String(parseInt(h.slice(0,2))+1).padStart(2,"0") + ":00";
                    const disabled = !isInsideSchedule(h, endH) || isBooked(h, endH);
                    return (
                      <button key={h}
                        disabled={disabled}
                        onClick={()=>book(h)}
                        className={`px-3 py-2 rounded-lg border text-sm
                          ${disabled
                            ? "border-white/10 bg-white/5 text-white/40 cursor-not-allowed"
                            : "border-pink-400/30 bg-pink-600/30 hover:bg-pink-600/40"}`}
                      >
                        {h}
                      </button>
                    );
                  })}
                </div>

                {msg && <p className={`mt-3 text-sm ${/confirmada/i.test(msg) ? "text-emerald-300" : "text-red-300"}`}>{msg}</p>}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
