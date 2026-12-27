import { useState } from "react";
import { PRIORITAETEN } from "../lib/prioritaeten";

function TaskForm({ onAdd }) {
  const [titel, setTitel] = useState("");
  const [prioritaet, setPrioritaet] = useState("normal");
  const [faelligAm, setFaelligAm] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (titel.trim() === "") return;
    onAdd(titel.trim(), prioritaet, faelligAm);
    setTitel("");
    setPrioritaet("normal");
    setFaelligAm("");
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setTitel("");
      setFaelligAm("");
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-form__input"
        type="text"
        value={titel}
        onChange={(event) => setTitel(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Was ist zu tun?"
      />
      <select
        className="task-form__select"
        value={prioritaet}
        onChange={(event) => setPrioritaet(event.target.value)}
      >
        {PRIORITAETEN.map((p) => (
          <option key={p.wert} value={p.wert}>
            {p.text}
          </option>
        ))}
      </select>

      <label className="task-form__date-label">
        Fällig am
        <input
          className="task-form__date"
          type="date"
          value={faelligAm}
          onChange={(event) => setFaelligAm(event.target.value)}
        />
      </label>

      <button className="task-form__button" type="submit">
        Hinzufügen
      </button>
    </form>
  );
}

export default TaskForm;
