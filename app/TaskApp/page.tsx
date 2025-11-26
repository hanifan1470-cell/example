
"use client";
import { useState, useEffect } from "react";
import styles from "./TaskApp.module.css";

type Task = {
  id: string;
  title: string;
};

type ColumnKey = "todo" | "inprogress" | "done";

type ColumnsState = {
  [key in ColumnKey]: Task[];
};

type DragItem = {
  colKey: ColumnKey;
  index: number;
} | null;

export default function TaskApp() {
  const initial: ColumnsState = {
    todo: [
      { id: "t1", title: "Contoh: Buat desain UI" },
      { id: "t2", title: "Contoh: Setup repo" },
    ],
    inprogress: [],
    done: [],
  };

  const [columns, setColumns] = useState<ColumnsState>(initial);
  const [dragItem, setDragItem] = useState<DragItem>(null);
  const [newTask, setNewTask] = useState<{ title: string; column: ColumnKey }>({ title: "", column: "todo" });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("task-columns");
      if (saved) setColumns(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("task-columns", JSON.stringify(columns));
    }
  }, [columns]);

  function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    const id = "t" + Math.random().toString(36).slice(2, 9);
    const item: Task = { id, title: newTask.title.trim() };
    setColumns((prev) => ({
      ...prev,
      [newTask.column]: [item, ...prev[newTask.column]],
    }));
    setNewTask({ title: "", column: "todo" });
  }

  function deleteTask(colKey: ColumnKey, id: string) {
    setColumns((prev) => ({
      ...prev,
      [colKey]: prev[colKey].filter((t) => t.id !== id),
    }));
  }

  function onDragStart(e: React.DragEvent<HTMLDivElement>, colKey: ColumnKey, index: number) {
    setDragItem({ colKey, index });
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>, targetColKey: ColumnKey) {
    e.preventDefault();
    if (!dragItem) return;

    setColumns((prev) => {
      const sourceArr = [...prev[dragItem.colKey]];
      const [moved] = sourceArr.splice(dragItem.index, 1);
      return {
        ...prev,
        [dragItem.colKey]: sourceArr,
        [targetColKey]: [moved, ...prev[targetColKey]],
      };
    });
    setDragItem(null);
  }

  function onDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Aplikasi Tugas</h1>

      <form onSubmit={addTask} className={styles.addForm}>
        <input
          className={styles.input}
          placeholder="Judul tugas baru"
          value={newTask.title}
          onChange={(e) => setNewTask((s) => ({ ...s, title: e.target.value }))}
        />
        <select
          className={styles.select}
          value={newTask.column}
          onChange={(e) => setNewTask((s) => ({ ...s, column: e.target.value as ColumnKey }))}
        >
          <option value="todo">Belum Dikerjakan</option>
          <option value="inprogress">Sedang Dikerjakan</option>
          <option value="done">Selesai</option>
        </select>
        <button type="submit" className={styles.button}>Tambah Tugas</button>
      </form>

      <div className={styles.board}>
        {Object.entries(columns).map(([colKey, items]) => (
          <div
            key={colKey}
            className={styles.column}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, colKey as ColumnKey)}
          >
            <h2 className={styles.colTitle}>
              {colKey === "todo" ? "Belum Dikerjakan" : colKey === "inprogress" ? "Sedang Dikerjakan" : "Selesai"} <span className={styles.count}>{items.length}</span>
            </h2>
            {items.length === 0 && <div className={styles.empty}>Belum ada tugas</div>}
            <div className={styles.cards}>
              {items.map((it, idx) => (
                <div
                  key={it.id}
                  className={styles.card}
                  draggable
                  onDragStart={(e) => onDragStart(e, colKey as ColumnKey, idx)}
                >
                  <span className={styles.cardTitle}>{it.title}</span>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => deleteTask(colKey as ColumnKey, it.id)}
                    aria-label="Hapus"
                  >
                    <span className={styles.deleteIcon}>🗑️</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}