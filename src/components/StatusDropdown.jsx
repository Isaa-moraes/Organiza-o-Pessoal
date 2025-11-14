import './StatusDropdown.css';

export default function StatusDropdown({ value, onChange }) {
  const options = [
    { key: "not_started", label: "Não iniciado", color: "var(--p-pink)", icon: "🔴" },
    { key: "in_progress", label: "Em andamento", color: "var(--p-rose)", icon: "🟡" },
    { key: "done", label: "Finalizado", color: "var(--p-lilac)", icon: "🟢" },
  ];

  const current = options.find(o => o.key === value) || options[0];

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "8px 10px",
        borderRadius: 12,
        border: "none",
        background: current.color,
        fontWeight: 700,
        cursor: "pointer",
      }}
    >
      {options.map(o => (
        <option key={o.key} value={o.key}>
          {o.icon} {o.label}
        </option>
      ))}
    </select>
  );
}