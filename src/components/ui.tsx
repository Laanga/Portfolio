"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { Row } from "../i18n/translations";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const icons = {
  github: (
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  ),
  x: <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.84L0 1.15h7.59l5.25 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z" />,
  email: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </g>
  ),
  cv: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
    </g>
  ),
  pin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.4" />
    </g>
  ),
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = "size-4" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} fill="currentColor">
      {icons[name]}
    </svg>
  );
}

/** Pill buttons, as in the rest of the site. */
export function Button({
  href,
  icon,
  children,
  variant = "solid",
  download = false,
  newTab = true,
}: {
  href: string;
  icon?: IconName;
  children: ReactNode;
  variant?: "solid" | "ghost" | "ink";
  download?: boolean;
  newTab?: boolean;
}) {
  return (
    <a href={href} {...(newTab ? external : {})} download={download || undefined} className={`btn btn-${variant}`}>
      {icon && <Icon name={icon} className="size-[0.95rem]" />}
      {children}
    </a>
  );
}

export function RoundLink({ href, icon, label }: { href: string; icon: IconName; label: string }) {
  return (
    <a href={href} {...external} rel="me noopener noreferrer" aria-label={label} title={label} className="btn btn-ghost btn-round">
      <Icon name={icon} className="size-[0.95rem]" />
    </a>
  );
}

// Dithered engravings (white pixels on transparent PNGs, see docs/illustrations.md)
const arts = [
  { id: "icarus", src: "/images/myth/icarus.png", width: 1100, height: 1108 },
  { id: "daedalus", src: "/images/myth/daedalus.png", width: 900, height: 1090 },
  { id: "apollo", src: "/images/myth/apollo.png", width: 900, height: 1166 },
];

/** The engravings of the blue panel, with blue scanlines, taking turns every few seconds. */
export function MythCycle({ labels }: { labels: readonly { alt: string; caption: string }[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setCurrent((i) => (i + 1) % arts.length), 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div className="myth hero-art">
        {arts.map((art, i) => (
          <figure key={art.id} className={`myth-slide ${i === current ? "is-current" : ""}`} aria-hidden={i !== current}>
            <div className="myth-image">
              <Image src={art.src} alt={labels[i].alt} width={art.width} height={art.height} unoptimized preload={i === 0} draggable={false} />
            </div>
          </figure>
        ))}
      </div>
      <p className="myth-caption mono">
        <span className="tabular-nums">
          {String(current + 1).padStart(2, "0")}/{String(arts.length).padStart(2, "0")}
        </span>
        <span key={current} className="myth-caption-text">
          {labels[current].caption}
        </span>
      </p>
    </>
  );
}

/** Mono section label with a running number, e.g. "01 — Proyectos". */
export function Label({ n, children, aside }: { n: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3">
      <h2 className="mono flex items-baseline gap-3">
        <span className="text-ink/45">{n}</span>
        {children}
      </h2>
      {aside && <span className="mono hidden text-ink/45 sm:inline">{aside}</span>}
    </div>
  );
}

// Screenshots, stack and year of each project, by id (the copy lives in translations.ts)
const projectMedia: Record<string, { image: string; fit: "cover" | "contain"; tags: string[]; year: string }> = {
  dakar: { image: "/images/dakar.jpg", fit: "cover", tags: ["JavaScript", "GSAP", "Cloudflare"], year: "2026" },
  deltazero: { image: "/images/icon.png", fit: "contain", tags: ["Next.js", "TypeScript", "Recharts"], year: "2026" },
  kata: { image: "/images/kata.png", fit: "cover", tags: ["Next.js", "Supabase", "PostgreSQL"], year: "2026" },
};

export function ProjectCard({
  project,
  index,
}: {
  project: { id: string; name: string; detail: string; note: string; url: string };
  index: number;
}) {
  const media = projectMedia[project.id];
  return (
    <li style={{ "--i": index } as CSSProperties}>
      <a href={project.url} {...external} className="project group">
        <span className={`project-media ${media.fit === "contain" ? "project-media-contain" : ""}`}>
          <Image
            src={media.image}
            alt=""
            fill
            sizes="(min-width: 1800px) 26vw, (min-width: 640px) 16rem, 100vw"
            className={media.fit === "contain" ? "object-contain" : "object-cover"}
            draggable={false}
          />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="flex items-start justify-between gap-3">
            <span className="display project-title">{project.name}</span>
            <span className="mono mt-1 text-ink/50">{media.year}</span>
          </span>
          <span className="mt-2 text-[0.95rem] font-semibold text-ink">{project.detail}</span>
          <span className="mt-1 text-[0.875rem] leading-snug text-ink/65">{project.note}</span>
          <span className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {media.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </span>
        </span>
      </a>
    </li>
  );
}

export function RowList({ rows }: { rows: readonly Row[] }) {
  return (
    <ul className="space-y-4">
      {rows.map((row) => (
        <li key={row.id} className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="mono flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-ink/[0.07] text-[0.56rem] tracking-normal text-ink/60"
          >
            {row.logo ? <Image src={row.logo} alt="" width={32} height={32} className="size-full object-cover" /> : row.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-[0.95rem] font-semibold">
                {row.url ? (
                  <a href={row.url} {...external} className="link">
                    {row.name}
                  </a>
                ) : (
                  row.name
                )}
              </span>
              {row.right && <span className="mono shrink-0 text-ink/50">{row.right}</span>}
            </span>
            <span className="block text-[0.875rem] text-ink/70">{row.detail}</span>
            {row.note && <span className="mt-1.5 block text-[0.82rem] leading-snug text-ink/55">{row.note}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
