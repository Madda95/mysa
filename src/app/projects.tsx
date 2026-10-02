"use client";

import { MassageDetail } from "@/components/MassageDetail";
import { massaggi } from "@/const";
import Image from "next/image";
import { useState } from "react";

export default function Projects() {
  const [selected, setSelected] = useState<(typeof massaggi)[number] | null>(null);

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
              <button
                className="treatment"
                key={massaggio.id}
                type="button"
                onClick={() => setSelected(massaggio)}
                aria-haspopup="dialog"
                aria-label={`Scopri di più: ${massaggio.titolo}`}
              >
                <span className="treatment__image">
                  <Image
                    src={massaggio.previewImage[0]}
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
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="visit-section section-space" id="dove-siamo">
        <div className="site-shell visit-section__grid">
          <div className="visit-section__copy">
            <h2>Vieni a trovarmi.</h2>
            <p>Ti aspetto a Ronchi dei Legionari per un momento dedicato al tuo benessere.</p>
            <address>Via Rima, 21<br />Ronchi dei Legionari (GO)</address>
            <a className="button button--primary" href="tel:+393392935151">Chiama il +39 339 2935151 <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Mysa+Massaggi+Via+Rima+21+Ronchi+dei+Legionari" target="_blank" rel="noopener noreferrer">Apri le indicazioni <span aria-hidden="true">↗</span></a>
          </div>
          <div className="visit-section__map">
            <iframe
              title="Mappa di Mysa Massaggi a Ronchi dei Legionari"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2780.2220914977356!2d13.498439776253285!3d45.82683570917006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477ba7d075088f55%3A0x8175f38457e86125!2sMysa%20massaggi!5e0!3m2!1sit!2sit!4v1747036841356!5m2!1sit!2sit"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <MassageDetail
        title={selected?.titolo ?? ""}
        description={selected?.descrizione}
        images={selected?.previewImage ?? []}
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
