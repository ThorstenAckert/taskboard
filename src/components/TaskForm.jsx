/* Projekt TaskCard */

import { useState } from "react";
import { PRIORITAETEN } from "../lib/prioritaeten";

function TaskForm({ onAdd }) {
  const [titel, setTitel] = useState("");
  const [prioritaet, setPrioritaet] = useState("normal");

  function handleSubmit(event) {
    event.preventDefault();
    if (titel.trim() === "") return;
    onAdd(titel.trim(), prioritaet);
    setTitel("");
    setPrioritaet("normal");
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setTitel("");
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
      <button className="task-form__button" type="submit">
        Hinzufügen
      </button>
    </form>
  );
}

export default TaskForm;
