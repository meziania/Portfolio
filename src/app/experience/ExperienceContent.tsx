"use client";

import Reveal from "@/components/Reveal";
import { useContent } from "@/lib/i18n/LanguageProvider";

export default function ExperienceContent() {
  const { experience, education, certifications, ui } = useContent();
  const { experience: exp, education: edu } = ui;

  return (
    <div className="page-wrap">
      <Reveal className="page-head">
        <span className="page-tag mono">{exp.pageTag}</span>
        <h1>{exp.h1}</h1>
      </Reveal>

      <div className="timeline">
        {experience.map((e) => (
          <Reveal key={e.logo + e.date} as="div" className="tl-item">
            <div className="tl-logo mono" aria-hidden="true">{e.logo}</div>
            <div className="tl-content">
              <span className="tl-date mono">{e.date}</span>
              <h3>{e.title}</h3>
              <span className="tl-org">{e.org}</span>
              <p>{e.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <h2 className="section-title">{exp.educationTitle}</h2>
      <div className="edu-grid">
        {education.map((item) => (
          <Reveal key={item.title} className="edu-card">
            <span className="tl-date mono">{item.date}</span>
            <h3>{item.title}</h3>
            <span className="tl-org">{item.org}</span>
            <p>{item.desc}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="cert-box">
        <h3 className="mono">{edu.certTitle}</h3>
        <div className="tag-list">
          {certifications.map((cert) => (
            <span className="tag" key={cert}>{cert}</span>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
