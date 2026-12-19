"use client";

import { setConsent, useConsent } from "./cookie-consent";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2780.2220914977356!2d13.498439776253285!3d45.82683570917006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477ba7d075088f55%3A0x8175f38457e86125!2sMysa%20massaggi!5e0!3m2!1sit!2sit!4v1747036841356!5m2!1sit!2sit";

export function MapEmbed() {
  const consent = useConsent();

  if (consent === "accepted") {
    return (
      <iframe
        title="Mappa di Mysa Massaggi a Ronchi dei Legionari"
        src={MAP_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="map-placeholder">
      <p>La mappa è fornita da Google Maps, che usa cookie di terze parti. La carichiamo solo con il tuo consenso.</p>
      <button type="button" className="button button--primary" onClick={() => setConsent("accepted")}>
        Accetta e carica la mappa
      </button>
    </div>
  );
}
