"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { useContent } from "@/lib/i18n/LanguageProvider";

export default function CaseStudyView({ slug }: { slug: string }) {
  const { caseStudies, ui } = useContent();
  const study = caseStudies.find((item) => item.slug === slug);
  const labels = ui.caseStudy;

  if (!study) {
    notFound();
  }

  const sections = [
    { heading: labels.need, body: study.need },
    { heading: labels.contribution, body: study.contribution },
    { heading: labels.decision, body: study.decision },
    { heading: labels.result, body: study.result },
  ];

  return (
    <div className="page-wrap case-study">
      <Reveal className="page-head">
        <Link href="/projects" className="case-back">{labels.back}</Link>
        <h1>{study.title}</h1>
        <p>{study.problem}</p>
      </Reveal>

      {sections.map((section) => (
        <Reveal key={section.heading} className="case-block">
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </Reveal>
      ))}

      <Reveal className="case-block">
        <h2>{labels.skills}</h2>
        <div className="tag-list">
          {study.skills.map((skill) => (
            <span className="tag" key={skill}>{skill}</span>
          ))}
        </div>
      </Reveal>

      {study.links.length > 0 && (
        <Reveal className="case-block">
          <h2>{labels.links}</h2>
          <div className="project-links">
            {study.links.map((link) => (
              <a href={link.href} target="_blank" rel="noopener" key={link.href}>{link.label}</a>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="case-note">{study.illustration}</Reveal>
    </div>
  );
}
