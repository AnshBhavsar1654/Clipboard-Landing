"use client";

import { useRef, type ReactNode } from "react";

export function MobileMenu({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  function close() {
    if (!details.current?.open) return;
    details.current.open = false;
    toggle.current?.focus();
  }

  return (
    <details className="mobile-nav" ref={details} onKeyDown={(event) => {
      if (event.key === "Escape") close();
    }}>
      <summary className="icon-button" ref={toggle} aria-label="Menu">{icon}</summary>
      <nav aria-label="Mobile navigation" onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) close();
      }}>{children}</nav>
    </details>
  );
}
