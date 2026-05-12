import { useEffect, useState } from "react";

const KEY = "clarinote.provider.v1";

export type Provider = {
  name: string;
  email: string;
  clinicName: string;
  specialty: string;
};

const DEFAULT: Provider = {
  name: "Provider",
  email: "",
  clinicName: "Your Clinic",
  specialty: "Healthcare",
};

export function getProvider(): Provider {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    return { ...DEFAULT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT;
  }
}

export function setProvider(p: Partial<Provider>) {
  if (typeof window === "undefined") return;
  const next = { ...getProvider(), ...p };
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("clarinote-provider-updated"));
}

export function clearProvider() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("clarinote-provider-updated"));
}

export function useProvider() {
  const [provider, setState] = useState<Provider>(() => getProvider());
  useEffect(() => {
    const sync = () => setState(getProvider());
    window.addEventListener("clarinote-provider-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("clarinote-provider-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return provider;
}

export function timeBasedGreeting(date = new Date()): string {
  const h = date.getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}
