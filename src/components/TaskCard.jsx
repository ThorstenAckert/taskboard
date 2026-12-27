import { useState } from "react";

function TaskCard({
  id,
  title,
  done,
  priority,
  dueDate,
  onToggle,
  onDelete,
  onEdit,
}) {
  const [bearbeiten, setBearbeiten] = useState(false);
  const [neuerTitel, setNeuerTitel] = useState(title);

  // Heutiges Datum im Format YYYY-MM-DD ermitteln
  const heute = new Date();
  const heuteISO = `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, "0")}-${String(heute.getDate()).padStart(2, "0")}`;

  // Prüfen, ob die Aufgabe überfällig ist
  const ueberfaellig = Boolean(dueDate) && !done && dueDate < heuteISO;

  function speichern() {
    const bereinigt = neuerTitel.trim();

    if (!bereinigt) return;

    if (bereinigt !== title) {
      onEdit(id, bereinigt);
    }

    setNeuerTitel(bereinigt);
    setBearbeiten(false);
  }

  function abbrechen() {
    setNeuerTitel(title);
    setBearbeiten(false);
  }

  function tasteDruecken(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      speichern();
    }

    if (event.key === "Escape") {
      event.preventDefault();
      abbrechen();
    }
  }

  const datumText = dueDate
    ? new Date(dueDate + "T00:00:00").toLocaleDateString("de-DE")
    : "Kein Fälligkeitsdatum";

  return (
    <li
      className={[
        "task",
        done ? "task--done" : "",
        ueberfaellig ? "task--overdue" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <input type="checkbox" checked={done} onChange={onToggle} />

      {bearbeiten ? (
        <input
          className="task__edit"
          value={neuerTitel}
          onChange={(event) => setNeuerTitel(event.target.value)}
          onKeyDown={tasteDruecken}
          autoFocus
        />
      ) : (
        <span
          className="task__title"
          onClick={() => {
            setNeuerTitel(title);
            setBearbeiten(true);
          }}
          title="Klicken, um den Titel zu bearbeiten"
        >
          {title}
        </span>
      )}

      <span className={"task__prio task__prio--" + priority}>{priority}</span>

      <span className="task__due">
        {ueberfaellig ? "Überfällig: " : "Fällig: "}
        {datumText}
      </span>

      <button type="button" className="task__delete" onClick={onDelete}>
        Löschen
      </button>
    </li>
  );
}

export default TaskCard;
