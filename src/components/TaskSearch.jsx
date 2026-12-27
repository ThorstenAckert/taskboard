function TaskSearch({ value, onChange }) {
  return (
    <div className="search">
      <label className="search__label" htmlFor="task-search">
        Aufgaben suchen
      </label>

      <input
        id="task-search"
        type="text"
        placeholder="Suchbegriff eingeben ..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default TaskSearch;
