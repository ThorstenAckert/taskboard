/* Projekt TaskCard */

import { useEffect, useState } from "react";
import { rangVon } from "../lib/prioritaeten";
import TaskFilter from "../components/TaskFilter";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskStats from "../components/TaskStats";

const startTasks = [
  { id: "1", title: "Kaffee kaufen", done: false, priority: "normal" },
  { id: "2", title: "Abgabe vorbereiten", done: true, priority: "hoch" },
  { id: "3", title: "Rechnung zahlen", done: false, priority: "niedrig" },
];

function BoardSeite() {
  const [tasks, setTasks] = useState(() => {
    const gespeichert = localStorage.getItem("taskboard");
    return gespeichert ? JSON.parse(gespeichert) : startTasks;
  });
  const [filter, setFilter] = useState("alle");

  useEffect(() => {
    localStorage.setItem("taskboard", JSON.stringify(tasks));
  }, [tasks]);

  function handleToggle(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function handleAdd(titel, prioritaet) {
    const neu = {
      id: crypto.randomUUID(),
      title: titel,
      done: false,
      priority: prioritaet,
    };
    setTasks([...tasks, neu]);
  }

  const sichtbar = tasks
    .filter((task) => {
      if (filter === "offen") return !task.done;
      if (filter === "erledigt") return task.done;
      return true;
    })
    .toSorted((a, b) => rangVon(b.priority) - rangVon(a.priority));

  return (
    <>
      <TaskStats tasks={tasks} />
      <TaskForm onAdd={handleAdd} />
      <TaskFilter aktiv={filter} onWechsel={setFilter} />
      <TaskList tasks={sichtbar} onToggle={handleToggle} />
    </>
  );
}

export default BoardSeite;
