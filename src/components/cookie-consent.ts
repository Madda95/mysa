"use client";

import { useSyncExternalStore } from "react";

export type Consent = "accepted" | "rejected" | null;

const STORAGE_KEY = "cookieConsent";
const CHANGE_EVENT = "cookie-consent-change";

function readConsent(): Consent {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === "accepted" || value === "rejected" ? value : null;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Consent for third-party content (Google Maps). `undefined` until hydrated. */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, readConsent, () => undefined);
}

export function setConsent(value: Exclude<Consent, null>) {
  localStorage.setItem(STORAGE_KEY, value);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function resetConsent() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
