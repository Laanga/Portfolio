"use client";

import Image from "next/image";
import { useCallback, useState, type CSSProperties } from "react";
import Loader from "../components/Loader";
import { Button, Icon, Label, MythCycle, ProjectCard, RoundLink, RowList } from "../components/ui";
import { useLanguage } from "../i18n/LanguageContext";
import { CONTACT_EMAIL, SITE_NAME, SOCIAL_LINKS } from "@/lib/site";

export default function Home() {
  const { t, setLanguage, language } = useLanguage();
  // The intro plays once per visit; the page's own entrance waits under it.
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const reveal = useCallback(() => setRevealed(true), []);
  const finish = useCallback(() => setLoaderVisible(false), []);

  return (
    <>
      {loaderVisible && <Loader label={t.meta.loading} onReveal={reveal} onComplete={finish} />}
      <div className={`layout ${revealed ? "" : "intro-wait"}`} inert={loaderVisible} aria-hidden={loaderVisible || undefined}>
        {/* Who: the blue panel stays on screen while the work scrolls next to it. */}
        <header className="hero relative flex flex-col overflow-hidden">
          <MythCycle labels={t.arts} />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <span className="logo" role="img" aria-label={SITE_NAME} />
            <div className="flex items-center gap-3">
              <span className="mono hidden items-center gap-2 sm:flex">
                <i className="pulse" />
                {t.profile.availability}
              </span>
              <button
                type="button"
                onClick={() => setLanguage(language === "es" ? "en" : "es")}
                className="btn btn-ghost btn-small"
                aria-label={t.meta.switchAriaLabel}
                title={t.meta.switchAriaLabel}
              >
                {t.meta.switchLabel}
              </button>
            </div>
          </div>

          <div className="hero-body relative z-10 my-auto">
            <h1 className="display hero-name" aria-label={SITE_NAME}>
              <span className="reveal" style={{ "--d": "0ms" } as CSSProperties}>
                <span>ÁLVARO</span>
              </span>
              <span className="reveal" style={{ "--d": "90ms" } as CSSProperties}>
                <span className="outline-text">LANGA</span>
              </span>
            </h1>

            <div className="fade" style={{ "--d": "260ms" } as CSSProperties}>
              <p className="terminal mt-7">
                <span className="text-white/60">$ whoami</span>
                <strong>{t.profile.role}</strong>
              </p>

              <div className="mt-6 max-w-[31rem] space-y-3 text-[0.97rem] leading-[1.6] text-white/90">
                {t.bio.map((para, i) => (
                  <p key={i} className={i > 0 ? "bio-extra" : undefined}>
                    {para.map((part, j) =>
                      typeof part === "string" ? (
                        part
                      ) : (
                        <a key={j} href={part.url} target="_blank" rel="noopener noreferrer" className="link-light">
                          {part.text}
                        </a>
                      ),
                    )}
                  </p>
                ))}
              </div>

              <nav aria-label={t.links.email} className="mt-7 flex flex-wrap items-center gap-2.5">
                <Button href={t.profile.cvPath} icon="cv" download newTab={false}>
                  {t.links.cv}
                </Button>
                <Button href={`mailto:${CONTACT_EMAIL}`} icon="email" variant="ghost" newTab={false}>
                  {t.links.email}
                </Button>
                <RoundLink href={SOCIAL_LINKS.github} icon="github" label={t.links.github} />
                <RoundLink href={SOCIAL_LINKS.x} icon="x" label={t.links.x} />
              </nav>
            </div>
          </div>

          <div className="mono relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-white/75">
            <span className="flex items-center gap-1.5">
              <Icon name="pin" className="size-3.5" />
              {t.profile.location}
            </span>
            <span className="flex items-center gap-2 sm:hidden">
              <i className="pulse" />
              {t.profile.availability}
            </span>
          </div>
        </header>

        {/* What: the work, first thing on the right, on paper. */}
        <main className="paper relative">
          <div className="paper-inner">
            <section id="projects" aria-label={t.sections.projects}>
              <Label n="01" aside={t.sections.projectsNote}>
                {t.sections.projects}
              </Label>
              <ul className="stagger projects-grid">
                {t.projects.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </ul>
            </section>

            <div className="facts">
              <section id="experience" aria-label={t.sections.work}>
                <Label n="02">{t.sections.work}</Label>
                <RowList rows={t.work} />
              </section>
              <section id="education" aria-label={t.sections.education}>
                <Label n="03">{t.sections.education}</Label>
                <RowList rows={t.education} />
              </section>
            </div>
          </div>

          <footer id="contact" className="contact">
            <div className="contact-inner">
              <div className="contact-body">
                <p className="display contact-title">{t.contact.title}</p>
                <p className="contact-text text-ink/70">{t.contact.text}</p>
                <Button href={`mailto:${CONTACT_EMAIL}`} icon="email" variant="ink" newTab={false}>
                  {CONTACT_EMAIL}
                </Button>
              </div>
              <Image src="/images/myth/athena-ink.webp" alt={t.athena} width={1600} height={683} unoptimized className="contact-art" />
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
