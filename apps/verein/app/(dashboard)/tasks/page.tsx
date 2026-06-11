"use client";

import { useEffect, useState, useRef } from "react";
import type { Task, TaskModule, TaskStatus } from "@/lib/pocketbase";

const MODULES: TaskModule[] = ["verein", "trading", "privat", "projects"];
const STATUSES: TaskStatus[] = ["open", "in_progress", "done"];

const MODULE_COLORS: Record<TaskModule, string> = {
  verein: "bg-[#1a3d4d] text-white",
  trading: "bg-violet-600 text-white",
  privat: "bg-amber-500 text-white",
  projects: "bg-emerald-600 text-white",
};

const STATUS_LABELS: Record<TaskStatus, string> = {
  open: "Offen",
  in_progress: "In Arbeit",
  done: "Erledigt",
};

interface NewTaskForm {
  title: string;
  description: string;
  priority: number;
  module: TaskModule;
  due_date: string;
}

const DEFAULT_FORM: NewTaskForm = {
  title: "",
  description: "",
  priority: 3,
  module: "verein",
  due_date: "",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterModule, setFilterModule] = useState<TaskModule | "all">("all");
  const [filterStatus, setFilterStatus] = useState<TaskStatus | "all">("open");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<NewTaskForm>(DEFAULT_FORM);
  const [pbError, setPbError] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  const load = () => {
    const params = new URLSearchParams();
    if (filterModule !== "all") params.set("module", filterModule);
    if (filterStatus !== "all") params.set("status", filterStatus);

    fetch(`/api/tasks?${params}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setPbError(true);
        setTasks(d.tasks ?? []);
      });
  };

  useEffect(() => {
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterModule, filterStatus]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "n" && !showModal && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setShowModal(true);
        setTimeout(() => titleRef.current?.focus(), 50);
      }
      if (e.key === "Escape") setShowModal(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showModal]);

  const updateStatus = async (id: string, status: TaskStatus) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const deleteTask = async (id: string) => {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    load();
  };

  const createTask = async () => {
    if (!form.title.trim()) return;
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm(DEFAULT_FORM);
    setShowModal(false);
    load();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="font-display text-3xl text-[#1a1a1a]">Aufgaben</h1>
          <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
            {tasks.length} Einträge — Drücke <kbd className="px-1.5 py-0.5 bg-[#f5f3ee] border border-[#d4d0c8] rounded text-[10px] font-sans">n</kbd> für neue Aufgabe
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-[#1a3d4d] text-white text-sm font-sans rounded-md hover:bg-[#2a5a70] transition-colors"
        >
          Neue Aufgabe
        </button>
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-2">
        <div className="flex gap-1">
          <button
            onClick={() => setFilterModule("all")}
            className={`px-3 py-1 text-xs font-sans rounded-full border transition-colors ${
              filterModule === "all"
                ? "border-[#1a3d4d] bg-[#1a3d4d] text-white"
                : "border-[#d4d0c8] text-[#6b6b6b] hover:border-[#1a3d4d]"
            }`}
          >
            Alle Module
          </button>
          {MODULES.map((m) => (
            <button
              key={m}
              onClick={() => setFilterModule(m)}
              className={`px-3 py-1 text-xs font-sans rounded-full border transition-colors capitalize ${
                filterModule === m
                  ? "border-[#1a3d4d] bg-[#1a3d4d] text-white"
                  : "border-[#d4d0c8] text-[#6b6b6b] hover:border-[#1a3d4d]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-3 py-1 text-xs font-sans rounded-full border transition-colors ${
              filterStatus === "all"
                ? "border-[#1a3d4d] bg-[#1a3d4d] text-white"
                : "border-[#d4d0c8] text-[#6b6b6b] hover:border-[#1a3d4d]"
            }`}
          >
            Alle Status
          </button>
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1 text-xs font-sans rounded-full border transition-colors ${
                filterStatus === s
                  ? "border-[#1a3d4d] bg-[#1a3d4d] text-white"
                  : "border-[#d4d0c8] text-[#6b6b6b] hover:border-[#1a3d4d]"
              }`}
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {/* PB Error Banner */}
      {pbError && (
        <div className="mb-4 px-4 py-3 bg-amber-50 border border-amber-200 rounded-md">
          <p className="text-sm font-sans text-amber-800">
            Pocketbase nicht verbunden — Tasks werden nicht gespeichert. Pocketbase starten: <code className="font-mono text-xs">docker-compose up pocketbase</code>
          </p>
        </div>
      )}

      {/* Task Table */}
      <div className="bg-white rounded-lg border border-[#e5e0d8] overflow-hidden">
        {tasks.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="text-sm font-sans text-[#6b6b6b]">Keine Aufgaben gefunden.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e0d8]">
                <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide w-8">P</th>
                <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Aufgabe</th>
                <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide hidden sm:table-cell">Modul</th>
                <th className="px-5 py-3 text-left text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide hidden md:table-cell">Status</th>
                <th className="px-5 py-3 text-right text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Aktion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e0d8]">
              {tasks.map((t) => (
                <tr key={t.id} className="hover:bg-[#fafaf8] transition-colors">
                  <td className="px-5 py-3">
                    <span className="text-sm font-sans font-medium text-[#1a3d4d]">{t.priority}</span>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-sm font-sans text-[#1a1a1a]">{t.title}</p>
                    {t.description && (
                      <p className="text-xs font-sans text-[#6b6b6b] mt-0.5 truncate max-w-xs">{t.description}</p>
                    )}
                  </td>
                  <td className="px-5 py-3 hidden sm:table-cell">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-sans font-medium ${MODULE_COLORS[t.module]}`}>
                      {t.module}
                    </span>
                  </td>
                  <td className="px-5 py-3 hidden md:table-cell">
                    <select
                      value={t.status}
                      onChange={(e) => updateStatus(t.id, e.target.value as TaskStatus)}
                      className="text-xs font-sans text-[#1a1a1a] bg-transparent border-none outline-none cursor-pointer"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => deleteTask(t.id)}
                      className="text-xs font-sans text-[#6b6b6b] hover:text-red-600 transition-colors"
                    >
                      Löschen
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* New Task Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl border border-[#e5e0d8] shadow-xl p-6 w-full max-w-md mx-4">
            <h2 className="font-display text-xl text-[#1a1a1a] mb-5">Neue Aufgabe</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-1">
                  Titel *
                </label>
                <input
                  ref={titleRef}
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  onKeyDown={(e) => { if (e.key === "Enter") createTask(); }}
                  className="w-full px-3 py-2 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d]"
                  placeholder="Aufgaben-Titel"
                />
              </div>
              <div>
                <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-1">
                  Beschreibung
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d] resize-none h-20"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-1">
                    Priorität (1–5)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-1">
                    Modul
                  </label>
                  <select
                    value={form.module}
                    onChange={(e) => setForm({ ...form, module: e.target.value as TaskModule })}
                    className="w-full px-3 py-2 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d]"
                  >
                    {MODULES.map((m) => (
                      <option key={m} value={m} className="capitalize">{m}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm font-sans text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors"
              >
                Abbrechen
              </button>
              <button
                onClick={createTask}
                disabled={!form.title.trim()}
                className="px-4 py-2 bg-[#1a3d4d] text-white text-sm font-sans rounded-md hover:bg-[#2a5a70] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Erstellen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
