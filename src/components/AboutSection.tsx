"use client";

import React from "react";
import type { IconType } from "react-icons";
import {
  SiClaude,
  SiCss,
  SiDocker,
  SiGithub,
  SiGithubactions,
  SiGithubcopilot,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiReactquery,
  SiExpress,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { TbApi, TbBrandOpenai, TbStack2 } from "react-icons/tb";
import MythArt from "./MythArt";
import { useLanguage } from "../i18n/LanguageContext";

type Technology = {
  name: string;
  icon: IconType;
};

const frontend: Technology[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "TanStack Query", icon: SiReactquery },
  { name: "Zustand", icon: TbStack2 },
];

const backend: Technology[] = [
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "Python", icon: SiPython },
  { name: "Java", icon: SiOpenjdk },
  { name: "MySQL", icon: SiMysql },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Supabase", icon: SiSupabase },
  { name: "REST APIs", icon: TbApi },
];

const cloud: Technology[] = [
  { name: "Docker", icon: SiDocker },
  { name: "Amazon S3", icon: FaAws },
  { name: "GitHub", icon: SiGithub },
  { name: "GitHub Actions", icon: SiGithubactions },
  { name: "Vercel", icon: SiVercel },
];

const artificialIntelligence: Technology[] = [
  { name: "Claude Code", icon: SiClaude },
  { name: "Codex", icon: TbBrandOpenai },
  { name: "GitHub Copilot", icon: SiGithubcopilot },
  { name: "n8n", icon: SiN8N },
];

// Same order as the first four entries of t.about.professionalSkills
const skillIcons: IconType[] = [SiReact, SiNodedotjs, SiClaude, SiPython];

export default function AboutSection() {
  const { t } = useLanguage();
  const highlights = t.about.professionalSkills.slice(0, 4);
  return (
    <section id="about" className="section about">
      <MythArt
        art="daedalus"
        className="about-art"
        sizes="(max-width: 900px) 100vw, 46vw"
        fragments={[
          { className: "frag-wing", at: "80% 6%" },
          { className: "frag-hand", at: "28% 36%" },
        ]}
      />
      <div className="container">
        <div className="about-layout">
          <div className="about-main">
            <h2 className="section-title about-statement">{t.about.statement}<em>.</em></h2>
            <div className="about-copy body-copy">
              <p>{t.about.description1}</p>
              <p>{t.about.description2}</p>
            </div>
          </div>
        </div>
        <div className="skills-grid">
          {highlights.map((skill, i) => {
            const Icon = skillIcons[i];
            return <article className="skill" key={skill}><span className="skill-icon"><Icon aria-hidden="true" /></span><strong>{skill}</strong></article>;
          })}
        </div>
      </div>
      <div className="tech-band theme-light">
        <div className="container tech-catalog" aria-label={t.about.stackTitle}>
          <div className="tech-catalog-head">
            <p className="body-copy">{t.about.stackDescription}</p>
          </div>
          <div className="tech-groups">
            {[
              { title: t.about.frontendStackTitle, items: frontend },
              { title: t.about.backendStackTitle, items: backend },
              { title: t.about.cloudStackTitle, items: cloud },
              { title: t.about.aiStackTitle, items: artificialIntelligence },
            ].map((group) => (
              <section className="tech-group" key={group.title}>
                <h3 className="tech-group-title">{group.title}</h3>
                <ul>{group.items.map(({ name, icon: Icon }) => <li key={name}><Icon className="tech-icon" aria-hidden="true" /><span>{name}</span></li>)}</ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
