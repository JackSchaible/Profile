"use client";

import { useEffect } from "react";

/** Opens (and scrolls to) the <details> a #hash points at, on load and on change. */
export default function HashOpener(): React.ReactNode {
  useEffect(() => {
    const openFromHash = (): void => {
      const id = decodeURIComponent(globalThis.location.hash.slice(1));
      if (!id) {
        return;
      }
      const target = document.querySelector(`[id="${CSS.escape(id)}"]`);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView();
      }
    };
    openFromHash();
    globalThis.addEventListener("hashchange", openFromHash);
    return (): void =>
      globalThis.removeEventListener("hashchange", openFromHash);
  }, []);
  return undefined;
}
