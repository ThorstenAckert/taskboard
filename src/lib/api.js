const BASIS = import.meta.env.VITE_API_BASIS ?? "http://localhost:3001";

async function anfrage(pfad, optionen) {
  const antwort = await fetch(BASIS + pfad, optionen);

  if (!antwort.ok) {
    throw new Error("Der Server hat mit " + antwort.status + " geantwortet.");
  }

  return antwort.json();
}

export function tasksLaden() {
  return anfrage("/tasks");
}

export function taskAnlegen(task) {
  return anfrage("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
}

export function taskAendern(id, felder) {
  return anfrage("/tasks/" + id, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(felder),
  });
}

export function taskLoeschen(id) {
  return anfrage("/tasks/" + id, {
    method: "DELETE",
  });
}
