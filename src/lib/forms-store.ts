import { useEffect, useState, useCallback } from "react";

export type SavedForm = {
  id: string;
  name: string;
  uploadedAt: string; // ISO
  timesUsed: number;
  isDefault: boolean;
};

const KEY = "clarinote.forms.v1";

const seed: SavedForm[] = [
  {
    id: "f-1",
    name: "Physiotherapy Initial Assessment",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
    timesUsed: 23,
    isDefault: true,
  },
  {
    id: "f-2",
    name: "WSIB Initial Assessment",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    timesUsed: 9,
    isDefault: false,
  },
  {
    id: "f-3",
    name: "Daily Treatment Note",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    timesUsed: 4,
    isDefault: false,
  },
];

function read(): SavedForm[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as SavedForm[];
  } catch {
    return seed;
  }
}

function write(forms: SavedForm[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(forms));
  window.dispatchEvent(new Event("clarinote-forms-updated"));
}

export function useSavedForms() {
  const [forms, setForms] = useState<SavedForm[]>(() => read());

  useEffect(() => {
    const sync = () => setForms(read());
    window.addEventListener("clarinote-forms-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("clarinote-forms-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const addForm = useCallback((name: string) => {
    const all = read();
    const newForm: SavedForm = {
      id: `f-${Date.now()}`,
      name,
      uploadedAt: new Date().toISOString(),
      timesUsed: 0,
      isDefault: all.length === 0,
    };
    write([newForm, ...all]);
  }, []);

  const deleteForm = useCallback((id: string) => {
    write(read().filter((f) => f.id !== id));
  }, []);

  const setDefault = useCallback((id: string) => {
    write(read().map((f) => ({ ...f, isDefault: f.id === id })));
  }, []);

  const incrementUsed = useCallback((id: string) => {
    write(read().map((f) => (f.id === id ? { ...f, timesUsed: f.timesUsed + 1 } : f)));
  }, []);

  return { forms, addForm, deleteForm, setDefault, incrementUsed };
}
