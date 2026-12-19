import { contatti, DISCLAIMER_BENESSERE, whatsappHref, type Massaggio } from "@/const";
import Image from "next/image";

/** Photos, full description and call to action of a treatment: shared by the detail dialog and the treatment page. */
export function TreatmentContent({ massaggio }: { massaggio: Massaggio }) {
  return (
    <>
      {massaggio.images.length > 0 && (
        <div className="treatment-gallery">
          {massaggio.images.map((image, index) => (
            <div className="treatment-gallery__image" key={image}>
              <Image src={image} alt={`${massaggio.titolo}, immagine ${index + 1}`} fill sizes="(max-width: 767px) 50vw, 380px" />
            </div>
          ))}
        </div>
      )}
      <div className="treatment-copy">{massaggio.descrizione}</div>
      <p className="wellness-note">{DISCLAIMER_BENESSERE}</p>
      <p className="wellness-note">{contatti.ricevimento}</p>
      <div className="contact-actions">
        <a className="button button--primary" href={contatti.telefonoHref}>Chiama per informazioni <span aria-hidden="true">↗</span></a>
        <a
          className="button button--secondary"
          href={whatsappHref(`Ciao Susanna! Ho visto sul sito il trattamento "${massaggio.titolo}" e vorrei saperne di più. Quando avresti disponibilità per un appuntamento? Grazie!`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Scrivi su WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </>
  );
}
