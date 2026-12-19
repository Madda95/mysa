"use client";

import { MapEmbed } from "@/components/MapEmbed";
import { MassageDetail } from "@/components/MassageDetail";
import { contatti, DISCLAIMER_BENESSERE, massaggi, whatsappHref, type Massaggio } from "@/const";
import Image from "next/image";
import type { MouseEvent } from "react";
import { useState } from "react";

export default function Projects() {
  const [selected, setSelected] = useState<Massaggio | null>(null);

  function openDetail(event: MouseEvent<HTMLAnchorElement>, massaggio: Massaggio) {
    // Ctrl/Cmd/middle click keep the normal link behaviour (open the page in a new tab).
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSelected(massaggio);
  }

  return (
    <>
      <section className="treatments-section section-space" id="trattamenti">
        <div className="site-shell">
          <div className="section-heading">
            <h2>Trova il tuo massaggio.</h2>
            <p>Ogni trattamento è un invito ad ascoltare il corpo e dedicarsi il tempo che merita.</p>
          </div>
          <div className="treatments-grid">
            {massaggi.map((massaggio) => (
              <a
                className="treatment"
                key={massaggio.slug}
                href={`/massaggi/${massaggio.slug}`}
                onClick={(event) => openDetail(event, massaggio)}
                aria-haspopup="dialog"
              >
                <span className={`treatment__image${massaggio.images.length ? "" : " treatment__image--placeholder"}`}>
                  <Image
                    src={massaggio.images[0] ?? "/image/mark.png"}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 35vw, (max-width: 1023px) 45vw, 30vw"
                  />
                </span>
                <span className="treatment__content">
                  <span className="treatment__title">{massaggio.titolo}</span>
                  <span className="treatment__description">{massaggio.descrizioneLite}</span>
                  <span className="treatment__action">Scopri il trattamento <span aria-hidden="true">↗</span></span>
                </span>
              </a>
            ))}
          </div>
          <p className="wellness-note">{DISCLAIMER_BENESSERE}</p>
        </div>
      </section>

      <section className="visit-section section-space" id="dove-siamo">
        <div className="site-shell visit-section__grid">
          <div className="visit-section__copy">
            <h2>Vieni a trovarmi.</h2>
            <p>Ti aspetto a Ronchi dei Legionari per un momento dedicato al tuo benessere.</p>
            <address>
              {contatti.via}<br />
              {contatti.cap} {contatti.citta} ({contatti.provincia})
            </address>
            <p className="visit-section__note">{contatti.ricevimento}</p>
            <div className="contact-actions">
              <a className="button button--primary" href={contatti.telefonoHref}>Chiama il {contatti.telefono} <span aria-hidden="true">↗</span></a>
              <a className="button button--secondary" href={whatsappHref()} target="_blank" rel="noopener noreferrer">Scrivi su WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
            <a className="text-link" href={`mailto:${contatti.email}`}>Scrivi a {contatti.email} <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={contatti.mapsUrl} target="_blank" rel="noopener noreferrer">Apri le indicazioni <span aria-hidden="true">↗</span></a>
          </div>
          <div className="visit-section__map">
            <MapEmbed />
          </div>
        </div>
      </section>

      <MassageDetail massaggio={selected} onClose={() => setSelected(null)} />
    </>
  );
}
