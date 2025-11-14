import Navbar from "../components/Navbar";
import Calendar from "../components/Calendar";
import ENEMProgress from "../components/ENEMProgress";
import TaskCard from "../components/TaskCard";
import { useEffect, useState } from "react";
import './Dashboard.css';

const STORAGE_KEY = "planner_tasks_v1";

export default function Dashboard({ onNavigate, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setTasks(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e?.preventDefault();
    if (!title.trim()) return;
    const t = { id: Date.now(), title: title.trim(), time: time || "", status: "not_started", dateISO: new Date().toISOString() };
    setTasks(prev => [t, ...prev]);
    setTitle(""); setTime("");
  }

  function updateTask(updated) {
    setTasks(prev => prev.map(p => p.id === updated.id ? updated : p));
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(p => p.id !== id));
  }

  return (
    <>
      <Navbar onRoute={onNavigate} onLogout={onLogout} />
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <div>
                  <div className="h1">Tarefas do dia</div>
                  <div className="muted">Adicione tarefas com horário e veja sua lista</div>
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <button className="btn btn-soft" onClick={() => { /* quick action */ }}>+ Importar</button>
                  <button className="btn btn-pink" onClick={() => onNavigate("metas")}>Ir para Metas</button>
                </div>
              </div>

              <form onSubmit={addTask} style={{ display:"flex", gap:10 }}>
                <input className="input" placeholder="Nova tarefa..." value={title} onChange={e => setTitle(e.target.value)} />
                <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{width:120}} />
                <button className="btn btn-pink">Adicionar</button>
              </form>

              <div className="task-list" style={{ marginTop:12 }}>
                {tasks.length === 0 && <div className="muted">Nenhuma tarefa ainda — adicione uma :)</div>}
                {tasks.map(t => <TaskCard key={t.id} task={t} onUpdate={updateTask} onDelete={deleteTask} />)}
              </div>
            </div>

            {/* Calendar small */}
            <div className="card">
              <div className="h2">Calendário mensal</div>
              <div className="muted">Clique em um dia para ver tarefas</div>
              <div style={{ marginTop:12 }}>
                <Calendar tasks={tasks} />
              </div>
            </div>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <ENEMProgress />
            <div className="card">
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                <div>
                  <div className="h2">Hábitos de Hoje</div>
                  <div className="muted">Marque os hábitos que completou</div>
                </div>
                <div><button className="btn btn-soft">Ver hábitos</button></div>
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:8, marginTop:12 }}>
                <label style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  <div>Beber 2L de água</div>
                  <input type="checkbox" />
                </label>
                <label style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  <div>Estudo: 2 horas</div>
                  <input type="checkbox" />
                </label>
                <label style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  <div>Devocional</div>
                  <input type="checkbox" />
                </label>
              </div>
            </div>

            <div className="card">
              <div className="h2">Metas Rápidas</div>
              <div className="muted">Pequenos lembretes</div>
              <ul style={{ marginTop:10 }}>
                <li>Redações: 8/40</li>
                <li>Simulados: 3/6</li>
                <li>Arquivos organizados: 5/10</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}