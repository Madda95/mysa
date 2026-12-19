"use client";

import type { Massaggio } from "@/const";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef } from "react";
import { TreatmentContent } from "./TreatmentContent";

interface MassageDetailProps {
  massaggio: Massaggio | null;
  onClose: () => void;
}

export function MassageDetail({ massaggio, onClose }: MassageDetailProps) {
  const isOpen = massaggio !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!massaggio) return null;

  return (
    <div className="detail-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="massage-detail-title" ref={dialogRef}>
        <div className="detail-panel__top">
          <span>Mysa Massaggi</span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Chiudi i dettagli del massaggio"><XMarkIcon aria-hidden="true" /></button>
        </div>
        <div className="detail-panel__scroll">
          <h2 id="massage-detail-title">{massaggio.titolo}</h2>
          <TreatmentContent massaggio={massaggio} />
        </div>
      </div>
    </div>
  );
}
