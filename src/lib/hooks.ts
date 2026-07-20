"use client";

import { RefObject, useEffect, useRef } from "react";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Overlays here stack: the lightbox opens on top of the photo tour, which
 * stays mounted underneath. So each overlay has two distinct states —
 *
 *   `open`   the overlay is mounted and visible
 *   `active` it is also the *topmost* layer, and owns the keyboard
 *
 * Focus/Escape behaviour keys off `active` (only the top layer responds),
 * while focus restoration keys off `open` (restore when it truly closes, not
 * when something merely stacks over it).
 */

/**
 * Locks body scroll while `active`, compensating for the scrollbar's width so
 * the page underneath doesn't shift sideways when an overlay opens.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [active]);
}

/**
 * Remembers what was focused when the overlay opened and returns focus there
 * when it closes — so dismissing always lands the user back on the control
 * they opened it from.
 *
 * Keyed off `open`, not `active`: stacking the lightbox over the tour must not
 * yank focus back to "Show all photos".
 */
export function useFocusRestore(open: boolean) {
  const restoreTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreTo.current = document.activeElement as HTMLElement | null;

    return () => {
      const el = restoreTo.current;
      // The node can be gone if the tree it lived in unmounted underneath us.
      if (el?.isConnected) el.focus({ preventScroll: true });
    };
  }, [open]);
}

/**
 * Moves focus into the overlay when it opens. Targets the container itself so
 * screen readers announce the dialog's label before any control.
 *
 * Keyed off `open` so that re-becoming the top layer (on closing the lightbox)
 * does not steal focus away from the element we just restored it to.
 */
export function useInitialFocus(
  ref: RefObject<HTMLElement | null>,
  open: boolean
) {
  useEffect(() => {
    if (!open) return;
    ref.current?.focus({ preventScroll: true });
  }, [ref, open]);
}

/** Keeps Tab inside `ref` while it is the active layer. */
export function useFocusTrap(
  ref: RefObject<HTMLElement | null>,
  active: boolean
) {
  useEffect(() => {
    if (!active) return;
    const container = ref.current;
    if (!container) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Tab" || !container) return;

      const items = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null);

      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const activeEl = document.activeElement;

      if (event.shiftKey && (activeEl === first || activeEl === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [ref, active]);
}

/**
 * Calls `handler` on Escape while `active`. Only the topmost layer is ever
 * active, so Escape unwinds one layer per press.
 */
export function useEscape(active: boolean, handler: () => void) {
  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") handler();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, handler]);
}
