import { Footer, Navbar } from "@/components";
import { contatti } from "@/const";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy e cookie | Mysa Massaggi",
  description: "Come Mysa Massaggi tratta i dati personali e usa i cookie su questo sito.",
  alternates: { canonical: "/privacy-policy" },
};

const ULTIMO_AGGIORNAMENTO = "19 dicembre 2026";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="legal-page site-shell">
        <h1>Informativa sulla privacy e sui cookie</h1>

        <section>
          <h3>Titolare del trattamento</h3>
          <p>
            Mysa Massaggi – P.IVA {contatti.partitaIva}, {contatti.via}, {contatti.cap} {contatti.citta} ({contatti.provincia}).
            Email: <a href={`mailto:${contatti.email}`}>{contatti.email}</a> · Telefono: <a href={contatti.telefonoHref}>{contatti.telefono}</a>.
          </p>
        </section>

        <section>
          <h3>Quali dati trattiamo</h3>
          <ul>
            <li>
              <strong>Dati tecnici di navigazione:</strong> come ogni sito web, il server che lo ospita registra
              automaticamente dati tecnici (indirizzo IP, tipo di browser, pagine richieste, data e ora) necessari a
              erogare il sito e a garantirne la sicurezza.
            </li>
            <li>
              <strong>Dati che ci fornisci tu:</strong> se ci chiami o ci scrivi, trattiamo nome, numero di telefono,
              email e le informazioni che scegli di comunicarci per rispondere e organizzare l&apos;appuntamento.
            </li>
          </ul>
          <p>Il sito non contiene moduli di raccolta dati, strumenti di analytics né cookie di profilazione.</p>
        </section>

        <section>
          <h3>Cookie e tecnologie simili</h3>
          <ul>
            <li>
              <strong>Preferenza sul consenso (tecnico):</strong> salviamo nel tuo browser (localStorage, chiave
              <code> cookieConsent</code>) la scelta fatta sul banner, per non riproportelo a ogni visita. È
              necessario al funzionamento del sito e non richiede consenso.
            </li>
            <li>
              <strong>Google Maps (terze parti, solo con consenso):</strong> la mappa nella sezione &quot;Dove
              siamo&quot; è fornita da Google Ireland Ltd e viene caricata solo se accetti. Google può impostare
              cookie e raccogliere dati secondo la propria{" "}
              <a href="https://policies.google.com/privacy?hl=it" target="_blank" rel="noopener noreferrer">informativa sulla privacy</a>.
              Se rifiuti, la mappa non viene caricata e puoi comunque aprire le indicazioni su Google Maps con
              l&apos;apposito link.
            </li>
          </ul>
          <p>
            Puoi cambiare idea in qualsiasi momento con il pulsante &quot;Preferenze cookie&quot; in fondo a ogni
            pagina: il banner comparirà di nuovo.
          </p>
        </section>

        <section>
          <h3>Finalità e basi giuridiche</h3>
          <ul>
            <li>Erogare il sito e garantirne la sicurezza – legittimo interesse (art. 6.1.f GDPR).</li>
            <li>Rispondere alle tue richieste e gestire gli appuntamenti – misure precontrattuali e contrattuali (art. 6.1.b GDPR).</li>
            <li>Adempiere agli obblighi fiscali e di legge – obbligo legale (art. 6.1.c GDPR).</li>
            <li>Mostrare la mappa di Google Maps – consenso (art. 6.1.a GDPR), revocabile in ogni momento.</li>
          </ul>
        </section>

        <section>
          <h3>Conservazione</h3>
          <p>
            I dati delle richieste sono conservati per il tempo necessario a gestirle; i dati legati a prestazioni e
            fatturazione per il periodo previsto dalla normativa fiscale (di norma 10 anni). I dati tecnici di
            navigazione sono conservati dal fornitore di hosting per il tempo strettamente necessario.
          </p>
        </section>

        <section>
          <h3>I tuoi diritti</h3>
          <p>
            Puoi chiedere in ogni momento l&apos;accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione
            del trattamento, la portabilità e opporti al trattamento (artt. 15–22 GDPR), scrivendo a{" "}
            <a href={`mailto:${contatti.email}`}>{contatti.email}</a>. Hai inoltre diritto di proporre reclamo al
            Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>).
          </p>
        </section>

        <section>
          <h3>Modifiche</h3>
          <p>
            Questa informativa può essere aggiornata; la versione in vigore è sempre pubblicata su questa pagina.
            Ultimo aggiornamento: {ULTIMO_AGGIORNAMENTO}.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
