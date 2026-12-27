import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { rangVon } from "../lib/prioritaeten";
import { tasksLaden, taskAendern, taskAnlegen, taskLoeschen } from "../lib/api";
import TaskFilter from "../components/TaskFilter";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskStats from "../components/TaskStats";
import TaskSearch from "../components/TaskSearch";
import TaskSort from "../components/TaskSort";

function BoardSeite() {
  const [filter, setFilter] = useState("alle");
  const [suche, setSuche] = useState("");
  const [sortierung, setSortierung] = useState("prioritaet");
  const queryClient = useQueryClient();

  const {
    data: tasks,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: tasksLaden,
  });

  const aendern = useMutation({
    mutationFn: ({ id, felder }) => taskAendern(id, felder),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const anlegen = useMutation({
    mutationFn: (task) => taskAnlegen(task),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const loeschen = useMutation({
    mutationFn: (id) => taskLoeschen(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  if (isPending) return <p className="hinweis">Aufgaben werden geladen …</p>;
  if (isError)
    return <p className="hinweis hinweis--fehler">{error.message}</p>;

  function handleToggle(id) {
    const task = tasks.find((t) => t.id === id);
    aendern.mutate({ id, felder: { done: !task.done } });
  }

  function handleEdit(id, titel) {
    aendern.mutate({
      id,
      felder: {
        title: titel,
      },
    });
  }

  function handleAdd(titel, prioritaet, faelligAm) {
    anlegen.mutate({
      title: titel,
      done: false,
      priority: prioritaet,
      dueDate: faelligAm || null,
    });
  }

  function handleDelete(id) {
    loeschen.mutate(id);
  }

  let sichtbar = tasks
    .filter((task) => {
      if (filter === "offen") return !task.done;
      if (filter === "erledigt") return task.done;
      return true;
    })
    .filter((task) =>
      task.title
        .toLocaleLowerCase("de-DE")
        .includes(suche.trim().toLocaleLowerCase("de-DE")),
    );

  // Aufgaben sortieren
  sichtbar = [...sichtbar].sort((a, b) => {
    // Alphabetisch nach Titel
    if (sortierung === "titel") {
      return a.title.localeCompare(b.title, "de", {
        sensitivity: "base",
      });
    }

    // Nach Fälligkeitsdatum
    if (sortierung === "datum") {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return a.dueDate.localeCompare(b.dueDate);
    }

    // Standard: Priorität
    return rangVon(b.priority) - rangVon(a.priority);
  });

  return (
    <>
      <TaskStats tasks={tasks} />
      <TaskForm onAdd={handleAdd} />
      <TaskSearch value={suche} onChange={setSuche} />
      <TaskFilter aktiv={filter} onWechsel={setFilter} />
      <TaskSort wert={sortierung} onChange={setSortierung} />
      <TaskList
        tasks={sichtbar}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </>
  );
}

export default BoardSeite;
