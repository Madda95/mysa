"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { ReactNode, useEffect, useRef } from "react";

interface MassageDetailProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  images: string[];
  description: ReactNode;
}

export function MassageDetail({ isOpen, onClose, title, images, description }: MassageDetailProps) {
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

  if (!isOpen) return null;

  return (
    <div className="detail-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="massage-detail-title" ref={dialogRef}>
        <div className="detail-panel__top">
          <span>Mysa Massaggi</span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Chiudi i dettagli del massaggio"><XMarkIcon aria-hidden="true" /></button>
        </div>
        <div className="detail-panel__scroll">
          <h2 id="massage-detail-title">{title}</h2>
          <div className="detail-panel__images">
            {images.map((image, index) => (
              <div className="detail-panel__image" key={`${image}-${index}`}>
                <Image src={image} alt={`${title}, immagine ${index + 1}`} fill sizes="(max-width: 767px) 50vw, 35vw" />
              </div>
            ))}
          </div>
          <div className="detail-panel__description">{description}</div>
          <a className="button button--primary detail-panel__cta" href="tel:+393392935151">Chiedi informazioni <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  );
}
