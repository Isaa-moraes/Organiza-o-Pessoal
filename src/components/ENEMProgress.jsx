import './ENEMProgress.css';

export default function ENEMProgress({ data }) {
  const d = data && data.length ? data : [
    { area: "Linguagens", score: 68 },
    { area: "Humanas", score: 60 },
    { area: "Natureza", score: 52 },
    { area: "Matemática", score: 48 },
    { area: "Redação", score: 72 },
  ];

  return (
    <div className="card enem-card">
      <div className="enem-header">
        <div style={{ fontWeight: 700 }}>Progresso ENEM</div>
        <div className="muted">Mock data</div>
      </div>

      <div className="row-bar">
        {d.map(item => (
          <div key={item.area} className="enem-item">
            <div className="label-row">
              <div className="muted">{item.area}</div>
              <div style={{ fontWeight: 700 }}>{item.score}%</div>
            </div>
            <div className="enem-bar">
              <div className="enem-bar-fill" style={{ width: `${item.score}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}