import StatusDropdown from "./StatusDropdown";
import './TaskCard.css';

export default function TaskCard({ task, onUpdate, onDelete }) {
  // task: { id, title, time?, status }
  function toggleDone() {
    const s = task.status === "done" ? "not_started" : "done";
    onUpdate({ ...task, status: s });
  }

  return (
    <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <div style={{ fontWeight: 700 }}>{task.title}</div>
        <div className="muted" style={{ marginTop:6 }}>{task.time ? `⏰ ${task.time}` : ""}</div>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <StatusDropdown value={task.status} onChange={(s) => onUpdate({ ...task, status: s })} />
        <button className="btn" onClick={() => onDelete(task.id)} style={{ background: "transparent" }}>🗑️</button>
      </div>
    </div>
  );
}