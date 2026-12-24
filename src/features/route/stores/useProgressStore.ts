import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { MAX_HOURS, MIN_HOURS, type Progress } from "../validations/backupSchema";

export type UndoReason = "done" | "cleared" | "restoredBackup";

type ProgressState = Progress & {
  /** What to go back to if the last big change was a mistake. Not saved. */
  undo: { reason: UndoReason; previous: Progress } | null;
  toggleDone: (id: string) => void;
  markDone: (id: string) => void;
  toggleCriterion: (key: string) => void;
  setNote: (id: string, note: string) => void;
  setLink: (id: string, link: string) => void;
  addBack: (id: string) => void;
  leaveOff: (id: string) => void;
  setHoursPerWeek: (hours: number) => void;
  clear: () => void;
  loadBackup: (progress: Progress) => void;
  undoLast: () => void;
  dismissUndo: () => void;
};

export const initialProgress: Progress = {
  done: {},
  criteria: {},
  notes: {},
  links: {},
  restored: [],
  hoursPerWeek: 6,
};

export function pickProgress(state: Progress): Progress {
  const { done, criteria, notes, links, restored, hoursPerWeek } = state;
  return { done, criteria, notes, links, restored, hoursPerWeek };
}

/** Everything the site remembers. Saved in this browser only. */
export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      ...initialProgress,
      undo: null,
      toggleDone: (id) => set((state) => ({ done: { ...state.done, [id]: !state.done[id] }, undo: null })),
      markDone: (id) =>
        set((state) => ({
          done: { ...state.done, [id]: true },
          undo: { reason: "done", previous: pickProgress(state) },
        })),
      toggleCriterion: (key) =>
        set((state) => ({ criteria: { ...state.criteria, [key]: !state.criteria[key] } })),
      setNote: (id, note) => set((state) => ({ notes: { ...state.notes, [id]: note } })),
      setLink: (id, link) => set((state) => ({ links: { ...state.links, [id]: link } })),
      addBack: (id) =>
        set((state) => (state.restored.includes(id) ? state : { restored: [...state.restored, id] })),
      leaveOff: (id) => set((state) => ({ restored: state.restored.filter((other) => other !== id) })),
      setHoursPerWeek: (hours) =>
        set({ hoursPerWeek: Math.min(MAX_HOURS, Math.max(MIN_HOURS, Math.round(hours))) }),
      clear: () =>
        set((state) => ({
          ...initialProgress,
          hoursPerWeek: state.hoursPerWeek,
          undo: { reason: "cleared", previous: pickProgress(state) },
        })),
      loadBackup: (progress) =>
        set((state) => ({ ...progress, undo: { reason: "restoredBackup", previous: pickProgress(state) } })),
      undoLast: () => set((state) => (state.undo ? { ...state.undo.previous, undo: null } : state)),
      dismissUndo: () => set({ undo: null }),
    }),
    {
      // The github.io origin is shared by all his Pages sites, so the key has to be unique.
      name: "ai-engineering-route",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => pickProgress(state),
    },
  ),
);
