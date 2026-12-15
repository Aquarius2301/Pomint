import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { TodoStore, TodoTask } from "./types";

const TODO_STORE_KEY = "pomint-todo-store";

export const TODO_TITLE_MAX_LENGTH = 120;

function createId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

function normalizeTasks(tasks: unknown): TodoTask[] {
  if (!Array.isArray(tasks)) return [];

  const seen = new Set<string>();
  const normalized: TodoTask[] = [];

  for (const task of tasks) {
    if (!task || typeof task !== "object") continue;

    const value = task as Partial<TodoTask>;
    if (typeof value.id !== "string" || typeof value.title !== "string") {
      continue;
    }
    if (!value.id || seen.has(value.id)) continue;

    const title = value.title.trim().slice(0, TODO_TITLE_MAX_LENGTH);
    if (!title) continue;

    seen.add(value.id);
    normalized.push({
      id: value.id,
      title,
      done: typeof value.done === "boolean" ? value.done : false,
      createdAt:
        typeof value.createdAt === "number" && Number.isFinite(value.createdAt)
          ? value.createdAt
          : Date.now(),
    });
  }

  return normalized;
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      tasks: [],
      open: false,
      setOpen: (open) => set({ open }),
      addTask: (title) => {
        const value = title.trim().slice(0, TODO_TITLE_MAX_LENGTH);
        if (!value) return;

        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: createId(),
              title: value,
              done: false,
              createdAt: Date.now(),
            },
          ],
        }));
      },
      renameTask: (id, title) => {
        const value = title.trim().slice(0, TODO_TITLE_MAX_LENGTH);
        if (!value) return;

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, title: value } : task,
          ),
        }));
      },
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, done: !task.done } : task,
          ),
        })),
      removeTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      moveTask: (fromId, toId) =>
        set((state) => {
          if (fromId === toId) return state;

          const tasks = [...state.tasks];
          const fromIndex = tasks.findIndex((task) => task.id === fromId);
          const toIndex = tasks.findIndex((task) => task.id === toId);
          if (fromIndex === -1 || toIndex === -1) return state;

          const [moved] = tasks.splice(fromIndex, 1);
          tasks.splice(toIndex, 0, moved);
          return { tasks };
        }),
    }),
    {
      name: TODO_STORE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      migrate: (persistedState) => {
        const persisted = persistedState as Partial<TodoStore> | undefined;

        return {
          tasks: normalizeTasks(persisted?.tasks),
          open: typeof persisted?.open === "boolean" ? persisted.open : false,
        } as TodoStore;
      },
    },
  ),
);
