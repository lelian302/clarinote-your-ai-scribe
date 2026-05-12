import { useEffect, useState, useCallback } from "react";

export type QuickNote = { id: string; text: string; createdAt: string };
const KEY = "clarinote.quicknotes.v1";

function read(): QuickNote[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
}
function write(notes: QuickNote[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(notes));
  window.dispatchEvent(new Event("clarinote-quicknotes-updated"));
}

export function useQuickNotes() {
  const [notes, setNotes] = useState<QuickNote[]>(() => read());
  useEffect(() => {
    const sync = () => setNotes(read());
    window.addEventListener("clarinote-quicknotes-updated", sync);
    return () => window.removeEventListener("clarinote-quicknotes-updated", sync);
  }, []);
  const add = useCallback((text: string) => {
    if (!text.trim()) return;
    write([{ id: `qn-${Date.now()}`, text: text.trim(), createdAt: new Date().toISOString() }, ...read()]);
  }, []);
  const remove = useCallback((id: string) => write(read().filter(n => n.id !== id)), []);
  return { notes, add, remove };
}
