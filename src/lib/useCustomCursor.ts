import { useSyncExternalStore } from "react";

const key = "custom-cursor";
const changeEvent = "custom-cursor-change";
const supported =
  "(min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(update: () => void) {
  const media = window.matchMedia(supported);
  media.addEventListener("change", update);
  window.addEventListener("storage", update);
  window.addEventListener(changeEvent, update);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener("storage", update);
    window.removeEventListener(changeEvent, update);
  };
}

// null hides the switch on devices where the native pointer must stay active.
function snapshot(): boolean | null {
  if (!window.matchMedia(supported).matches) return null;
  return localStorage.getItem(key) !== "off";
}

export function useCustomCursor() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}

export function setCustomCursor(enabled: boolean) {
  localStorage.setItem(key, enabled ? "on" : "off");
  window.dispatchEvent(new Event(changeEvent));
}
