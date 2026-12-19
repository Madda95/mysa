"use client";

import Link from "next/link";
import { resetConsent, setConsent, useConsent } from "./cookie-consent";

export function CookieBanner() {
  const consent = useConsent();

  if (consent !== null) return null;

  return (
    <aside className="cookie-banner" aria-label="Preferenze cookie">
      <p>
        Questo sito non usa cookie di profilazione né analytics. Se accetti, caricheremo la mappa di Google Maps, che imposta cookie di terze parti. Dettagli nella <Link href="/privacy-policy">privacy policy</Link>.
      </p>
      <div className="cookie-banner__actions">
        <button type="button" onClick={() => setConsent("rejected")}>Rifiuta</button>
        <button type="button" onClick={() => setConsent("accepted")}>Accetta</button>
      </div>
    </aside>
  );
}

export function CookiePreferencesButton() {
  return (
    <button type="button" className="site-footer__link-button" onClick={resetConsent}>
      Preferenze cookie
    </button>
  );
}
