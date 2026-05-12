import { useEffect, useState, useCallback } from "react";

export type SessionStatus = "Pending Review" | "Completed" | "Draft";
export type SessionRecord = {
  id: string;
  date: string;            // ISO
  ref: string;
  specialty: string;
  status: SessionStatus;
  edited?: boolean;
  editHistory: { at: string; what: string }[];
  note?: { Subjective: string; Objective: string; Assessment: string; Plan: string };
  followUpDate?: string;
};

const KEY = "clarinote.sessions.v1";

const seed: SessionRecord[] = [
  { id: "s-1", date: new Date().toISOString(), ref: "PT-0421", specialty: "Physiotherapy", status: "Completed", editHistory: [] },
  { id: "s-2", date: new Date().toISOString(), ref: "PT-0422", specialty: "Chiropractic", status: "Completed", editHistory: [] },
  { id: "s-3", date: new Date().toISOString(), ref: "PT-0423", specialty: "Dentistry", status: "Pending Review", editHistory: [] },
  { id: "s-4", date: new Date(Date.now() - 86400000).toISOString(), ref: "PT-0418", specialty: "Physiotherapy", status: "Completed", editHistory: [] },
  { id: "s-5", date: new Date(Date.now() - 86400000 * 2).toISOString(), ref: "PT-0419", specialty: "Chiropractic", status: "Pending Review", editHistory: [] },
];

function read(): SessionRecord[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) { localStorage.setItem(KEY, JSON.stringify(seed)); return seed; }
    return JSON.parse(raw);
  } catch { return seed; }
}
function write(s: SessionRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event("clarinote-sessions-updated"));
}

export function useSessions() {
  const [sessions, setSessions] = useState<SessionRecord[]>(() => read());
  useEffect(() => {
    const sync = () => setSessions(read());
    window.addEventListener("clarinote-sessions-updated", sync);
    return () => window.removeEventListener("clarinote-sessions-updated", sync);
  }, []);
  const update = useCallback((id: string, changes: Partial<SessionRecord>, changeNote?: string) => {
    write(read().map(s => s.id === id ? {
      ...s, ...changes, edited: true,
      editHistory: changeNote ? [...s.editHistory, { at: new Date().toISOString(), what: changeNote }] : s.editHistory,
    } : s));
  }, []);
  const add = useCallback((s: Omit<SessionRecord, "editHistory">) => {
    write([{ ...s, editHistory: [] }, ...read()]);
  }, []);
  return { sessions, update, add };
}
