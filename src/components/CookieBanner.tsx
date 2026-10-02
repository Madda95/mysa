"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("cookieConsent") === null);
  }, []);

  function choose(value: "accepted" | "rejected") {
    localStorage.setItem("cookieConsent", value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Preferenze cookie">
      <p>
        Utilizziamo i cookie per migliorare la tua esperienza sul sito. Consulta la nostra <Link href="/privacy-policy">politica sulla privacy</Link>.
      </p>
      <div className="cookie-banner__actions">
        <button type="button" onClick={() => choose("rejected")}>Rifiuta</button>
        <button type="button" onClick={() => choose("accepted")}>Accetta</button>
      </div>
    </aside>
  );
}
