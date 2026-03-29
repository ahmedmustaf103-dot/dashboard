import { useEffect } from "react";

/**
 * Locks document scroll while `locked` is true (e.g. mobile nav open).
 * Optionally calls `onEscape` when Escape is pressed while locked.
 */
export function useBodyScrollLockWhen(locked: boolean, onEscape?: () => void): void {
  useEffect(() => {
    if (!locked) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape?.();
    };

    if (onEscape) window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      if (onEscape) window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [locked, onEscape]);
}
