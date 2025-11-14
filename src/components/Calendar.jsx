import { useMemo, useState } from "react";
import './Calendar.css';

function monthMatrix(year, month) {
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const matrix = [];
  let week = new Array(7).fill(null);
  let day = 1;

  // Preenche a primeira semana
  for (let i = startDay; i < 7; i++) week[i] = day++;
  matrix.push(week);

  // Preenche as demais semanas
  while (day <= daysInMonth) {
    week = new Array(7).fill(null);
    for (let i = 0; i < 7 && day <= daysInMonth; i++) week[i] = day++;
    matrix.push(week);
  }
  return matrix;
}

export default function Calendar({ tasks = [] }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const weeks = useMemo(() => monthMatrix(viewYear, viewMonth), [viewYear, viewMonth]);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else setViewMonth(m => m - 1);
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else setViewMonth(m => m + 1);
  }

  const monthName = new Date(viewYear, viewMonth, 1).toLocaleString(undefined, { month: "long" });
  const selectedISO = new Date(viewYear, viewMonth, selectedDay).toISOString().slice(0, 10);
  const tasksForDay = tasks.filter(t => t.dateISO && t.dateISO.slice(0,10) === selectedISO);

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button className="btn" onClick={prevMonth}>◀</button>
        <div style={{ fontWeight: 700, textTransform: "capitalize" }}>
          {monthName} {viewYear}
        </div>
        <button className="btn" onClick={nextMonth}>▶</button>
      </div>

      <div className="calendar-grid">
        {["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].map(d => (
          <div key={d} className="calendar-weekday">{d}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {weeks.flat().map((day, idx) => {
          const isToday =
            day &&
            viewMonth === today.getMonth() &&
            viewYear === today.getFullYear() &&
            day === today.getDate();
          const isSelected = day === selectedDay;
          const hasTask = day && tasks.some(t => t.dateISO && t.dateISO.slice(0,10) === new Date(viewYear, viewMonth, day).toISOString().slice(0,10));

          return (
            <div
              key={idx}
              className={`calendar-day ${isToday ? "today" : ""} ${isSelected ? "selected" : ""}`}
              onClick={() => day && setSelectedDay(day)}
            >
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div style={{ fontWeight:600 }}>{day || ""}</div>
                {hasTask && <div className="task-dot" />}
              </div>
              <div className="muted" style={{ marginTop: 8, fontSize: 13 }}>
                {isSelected ? (tasksForDay.length ? tasksForDay.map(t => <div key={t.id}>• {t.title}</div>) : "Nenhuma tarefa") : ""}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}