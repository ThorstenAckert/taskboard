/* Projekt TaskCard */

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { rangVon } from "../lib/prioritaeten";
import { tasksLaden, taskAendern, taskAnlegen } from "../lib/api";
import TaskFilter from "../components/TaskFilter";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskStats from "../components/TaskStats";

function BoardSeite() {
  const [filter, setFilter] = useState("alle");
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

  if (isPending) return <p className="hinweis">Aufgaben werden geladen …</p>;
  if (isError)
    return <p className="hinweis hinweis--fehler">{error.message}</p>;

  function handleToggle(id) {
    const task = tasks.find((t) => t.id === id);
    aendern.mutate({ id, felder: { done: !task.done } });
  }

  function handleAdd(titel, prioritaet) {
    anlegen.mutate({ title: titel, done: false, priority: prioritaet });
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
