"use client";
import { useSyncExternalStore } from "react";

const EVENT = "portfolio-motion-change";
type Preference = "on" | "off";

const readPreference = (): Preference => {
  const value = document.documentElement.dataset.motion;
  return value === "on" || value === "off"
    ? value
    : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
};

function subscribe(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  window.addEventListener(EVENT, listener);
  return () => {
    media.removeEventListener("change", listener);
    window.removeEventListener(EVENT, listener);
  };
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, readPreference, () => "on");
}

export function setMotionPreference(value: Preference) {
  document.documentElement.dataset.motion = value;
  window.dispatchEvent(new Event(EVENT));
}
