const SORTIERUNGEN = [
  { wert: "prioritaet", text: "Priorität" },
  { wert: "titel", text: "Titel (A–Z)" },
  { wert: "datum", text: "Fälligkeitsdatum" },
];

function TaskSort({ wert, onChange }) {
  return (
    <label className="sort">
      <span className="sort__label">Sortieren nach</span>

      <select value={wert} onChange={(event) => onChange(event.target.value)}>
        {SORTIERUNGEN.map((option) => (
          <option key={option.wert} value={option.wert}>
            {option.text}
          </option>
        ))}
      </select>
    </label>
  );
}

export default TaskSort;
