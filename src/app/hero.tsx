import Image from "next/image";

export default function Hero() {
  return (
    <header className="hero" id="inizio">
      <div className="site-shell hero__inner">
        <div className="hero__copy">
          <h1>Mysa. Il tempo di <em>stare bene.</em></h1>
          <p className="hero__intro">
            Un invito a rallentare, riconnettersi con se stessi e ritrovare
            equilibrio. A Ronchi dei Legionari, ogni massaggio è un momento da
            dedicare a te.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#trattamenti">Esplora i massaggi <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#chi-sono">Conosci Susanna <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="hero__visual">
          <Image
            src="/image/hero.jpg"
            alt="Susanna Miotti, massaggiatrice di Mysa"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 50vw"
            className="hero__photo"
          />
          <figcaption className="hero__caption">Susanna Miotti · Mysa Massaggi</figcaption>
        </figure>
      </div>
    </header>
  );
}
