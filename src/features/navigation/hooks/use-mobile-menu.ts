import { useCallback, useEffect, useRef, useState } from "react";

/** Matches Tailwind's `lg` breakpoint, where the desktop nav takes over. */
const DESKTOP_QUERY = "(min-width: 64rem)";

/**
 * Open/close state for the mobile menu. Closes on Escape (returning focus
 * to the toggle button) and when the window grows to desktop width.
 */
export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((open) => !open), []);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }

    const desktop = window.matchMedia(DESKTOP_QUERY);
    function handleBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [isOpen]);

  return { isOpen, toggle, close, toggleRef };
}
