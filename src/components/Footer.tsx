"use client";

import React, { useContext } from "react";
import Image from "next/image";
import { useLanguage } from "../i18n/LanguageContext";
import { LenisContext } from "./SmoothScroll";
import { SOCIAL_LINKS } from "@/lib/site";

export default function Footer() {
  const { t } = useLanguage();
  const lenis = useContext(LenisContext);

  const sections = [
    { id: "hero", label: t.footer.home },
    { id: "about", label: t.navigation.about },
    { id: "experience", label: t.navigation.experience },
    { id: "projects", label: t.navigation.projects },
    { id: "education", label: t.navigation.education },
  ];

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: id === "hero" ? 0 : -80, duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer" className="footer">
      <div className="footer-scene">
        <Image src="/images/myth/athena.webp" alt={t.myth.art.athena} fill sizes="100vw" unoptimized />
      </div>

      <div className="container footer-inner">
        <div className="footer-panel">
          <div className="footer-columns">
            <nav aria-label={t.footer.indexTitle}>
              <h3 className="mono">{t.footer.indexTitle}</h3>
              <ul>
                {sections.map((section) => (
                  <li key={section.id}>
                    <button type="button" onClick={() => scrollToSection(section.id)}>{section.label}</button>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="mono">{t.footer.contactTitle}</h3>
              <ul>
                <li><a href={`mailto:${t.footer.email}`}>Email</a></li>
                <li><a href={SOCIAL_LINKS.x} target="_blank" rel="me noreferrer">X</a></li>
                <li><a href={SOCIAL_LINKS.github} target="_blank" rel="me noreferrer">GitHub</a></li>
                <li><a href={t.profile.cvPath} download>{t.profile.downloadCV}</a></li>
              </ul>
            </div>
          </div>

          <p className="footer-status mono"><i />{t.hero.availability} · {t.footer.remoteAvailability}</p>

          <div className="footer-bottom mono">
            <p>© {new Date().getFullYear()} Álvaro Langa</p>
            <p>{t.footer.madeIn}</p>
            <button type="button" className="footer-top-link" onClick={() => scrollToSection("hero")}>{t.footer.backToTop}</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
