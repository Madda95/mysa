import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/#chi-sono", label: "Chi sono" },
  { href: "/#trattamenti", label: "Massaggi" },
  { href: "/#dove-siamo", label: "Dove siamo" },
];

export function Navbar() {
  return (
    <nav className="site-nav" aria-label="Navigazione principale">
      <div className="site-shell site-nav__inner">
        <Link className="site-nav__brand" href="/" aria-label="Mysa Massaggi, torna all'inizio">
          <span className="site-nav__mark" aria-hidden="true"><Image src="/image/logo.svg" width={135} height={135} alt="" priority /></span>
          <span>Mysa<span>.</span></span>
        </Link>

        <div className="site-nav__desktop-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>

        <div className="site-nav__actions">
          <a className="site-nav__call" href="tel:+393392935151">Chiama ora <span aria-hidden="true">↗</span></a>
          <details className="site-nav__mobile-menu">
            <summary>Menu<span className="site-nav__menu-icon" aria-hidden="true" /></summary>
            <div className="site-nav__dropdown">
              {links.map((link) => <a key={link.href} href={link.href}>{link.label}<span aria-hidden="true">↗</span></a>)}
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
