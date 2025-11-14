import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import './Metas.css';

const STORAGE = "planner_metas_v1";
const COLORS = {
  ENEM: "#F2B6C6",
  Habitos: "#E7D8FF",
  Futuro: "#F8D7E3",
  Igreja: "#FFF9FB"
};

export default function Metas({ onNavigate, onLogout }) {
  const [metas, setMetas] = useState([]);
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState(10);
  const [category, setCategory] = useState("ENEM");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE);
    if (raw) setMetas(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(metas));
  }, [metas]);

  function addMeta(e) {
    e?.preventDefault();
    if (!title.trim()) return;
    const m = { id: Date.now(), title: title.trim(), current: 0, target: Number(target), category };
    setMetas(prev => [m, ...prev]);
    setTitle("");
  }

  function increment(id) {
    setMetas(prev => prev.map(m => m.id === id ? { ...m, current: Math.min(m.current + 1, m.target) } : m));
  }
  function removeMeta(id) {
    setMetas(prev => prev.filter(m => m.id !== id));
  }

  return (
    <>
      <Navbar onRoute={onNavigate} onLogout={onLogout} />
      <div className="container">
        <div style={{ maxWidth:820, margin:"0 auto", display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div className="h1">Metas Planner</div>
                <div className="muted">Adicione metas e acompanhe com barrinhas fofas</div>
              </div>

              <div>
                <button className="btn btn-pink" onClick={() => onNavigate("dashboard")}>Voltar</button>
              </div>
            </div>

            <form onSubmit={addMeta} style={{ display:"grid", gridTemplateColumns:"1fr 120px 140px 120px", gap:10, marginTop:12 }}>
              <input className="input" placeholder="Nova meta (ex: 40 redações)" value={title} onChange={e => setTitle(e.target.value)} />
              <input className="input" type="number" min="1" value={target} onChange={e => setTarget(e.target.value)} />
              <select className="input" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="ENEM">ENEM</option>
                <option value="Habitos">Hábitos</option>
                <option value="Futuro">Futuro</option>
                <option value="Igreja">Igreja</option>
              </select>
              <button className="btn btn-pink">Adicionar</button>
            </form>
          </div>

          <div style={{ display:"grid", gap:12 }}>
            {metas.length === 0 && <div className="card muted">Nenhuma meta ainda. Adicione uma :)</div>}
            {metas.map(m => {
              const pct = Math.round((m.current / Math.max(1, m.target)) * 100);
              return (
                <div key={m.id} className="card" style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div style={{ fontWeight:700 }}>{m.title}</div>
                      <div className="muted">{m.current}/{m.target}</div>
                    </div>
                    <div style={{ marginTop:10 }}>
                      <div style={{ background:"#f5f5f7", height:12, borderRadius:10 }}>
                        <div 
                            className={
                                "meta-progress-fill " + 
                                (m.category === "ENEM" ? "meta-bar-enem" :
                                m.category === "Habitos" ? "meta-bar-habitos" :
                                m.category === "Futuro" ? "meta-bar-futuro" :
                                "meta-bar-igreja")
                            }
                            style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="muted" style={{ marginTop:6 }}>{pct}%</div>
                    </div>
                  </div>

                  <div style={{ display:"flex", flexDirection:"column", gap:8, marginLeft:12 }}>
                    <button className="btn btn-soft" onClick={() => increment(m.id)}>+1</button>
                    <button className="btn" onClick={() => removeMeta(m.id)} style={{ background:"transparent" }}>Excluir</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}