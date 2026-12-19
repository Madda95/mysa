import { contatti, DISCLAIMER_BENESSERE, type Massaggio } from "@/const";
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
      <a className="button button--primary treatment-cta" href={contatti.telefonoHref}>Chiedi informazioni <span aria-hidden="true">↗</span></a>
    </>
  );
}
