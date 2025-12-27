import { useState, useEffect } from "react";

// ---------- Фильтр ----------
function Filter({ filter, setFilter }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <label>
        <input
          type="radio"
          checked={filter === "all"}
          onChange={() => setFilter("all")}
        />
        Все
      </label>{" "}
      <label>
        <input
          type="radio"
          checked={filter === "done"}
          onChange={() => setFilter("done")}
        />
        Выполненные
      </label>{" "}
      <label>
        <input
          type="radio"
          checked={filter === "active"}
          onChange={() => setFilter("active")}
        />
        Невыполненные
      </label>
    </div>
  );
}

// ---------- Задача ----------
function Task({ task, onToggle, onDelete, onEdit }) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.title);

  const save = () => {
    onEdit(task.id, text);
    setEdit(false);
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />

      {edit ? (
        <input value={text} onChange={e => setText(e.target.value)} />
      ) : (
        <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
          {task.title}
        </span>
      )}

      {edit ? (
        <button onClick={save}>Сохранить</button>
      ) : (
        <button onClick={() => setEdit(true)}>Редактировать</button>
      )}

      <button onClick={() => onDelete(task.id)}>Удалить</button>
    </li>
  );
}

// ---------- Приложение ----------
export default function App() {
  // 🔹 ВАЖНО: начальное состояние читаем СРАЗУ из localStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔹 Сохраняем при КАЖДОМ изменении tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: text, done: false }]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, title) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, title } : t
    ));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "done") return t.done;
    if (filter === "active") return !t.done;
    return true;
  });

  return (
    <div>
      <h2>Список задач</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Новая задача"
      />
      <button onClick={addTask}>Добавить</button>

      <Filter filter={filter} setFilter={setFilter} />

      <ul>
        {filteredTasks.map(task => (
          <Task
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </ul>
    </div>
  );
}
