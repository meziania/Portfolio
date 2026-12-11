"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import { useContent } from "@/lib/i18n/LanguageProvider";

export default function Home() {
  const { ui, profile, caseStudies } = useContent();
  const { home } = ui;

  return (
    <div className="page-wrap">
      <Reveal className="hero">
        <h1>{home.name}</h1>
        <p className="hero-title">{home.title}</p>
        <div className="eyebrow mono">{home.domains}</div>
        <p className="lead">{home.lead}</p>
        <div className="hero-ctas">
          <Link href="/projects" className="btn btn-primary">{home.ctaProjects}</Link>
          <a href={profile.cv} className="btn btn-ghost" download>{home.ctaCv}</a>
        </div>
      </Reveal>

      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="section-title">{home.featuredTitle}</h2>
        <div className="featured-grid">
          {caseStudies.map((study) => (
            <Reveal key={study.slug} className="featured-card">
              <h3>{study.title}</h3>
              <p><strong>{home.problemLabel}.</strong> {study.problem}</p>
              <p><strong>{home.contributionLabel}.</strong> {study.contribution}</p>
              <Link href={`/projects/${study.slug}`} className="case-link">{home.caseCta} →</Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
