import { contatti } from "@/const";
import Image from "next/image";
import Link from "next/link";
import { CookiePreferencesButton } from "./CookieBanner";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__inner">
        <div>
          <Link href="/" className="site-footer__brand" aria-label="Mysa Massaggi, torna all'inizio">
            <Image src="/image/logo.svg" alt="Mysa Massaggi Professionali" width={170} height={170} />
          </Link>
          <p>Un momento per ritrovare equilibrio.</p>
        </div>
        <div className="site-footer__details">
          <span>© {new Date().getFullYear()} Mysa Massaggi</span>
          <span>P.IVA {contatti.partitaIva}</span>
          <a href={`mailto:${contatti.email}`}>{contatti.email}</a>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <CookiePreferencesButton />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
