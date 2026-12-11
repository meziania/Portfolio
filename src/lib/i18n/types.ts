export type Locale = "fr" | "en";

export type NavItem = { n: string; label: string; href: string };

export type SkillModule = {
  idx: string;
  title: string;
  sub: string;
  tags: string[];
};

export type ProjectStatus = { label: string; kind: "live" | "progress" | "neutral" };
export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  flagship?: boolean;
  caseStudySlug?: string;
  browserUrl: string;
  previewClass: string;
  mockup: "fidapp" | "erd" | "pos" | "video" | "geo" | "table-bi" | "table-gestipro" | "optigest" | "gpsi";
  status: ProjectStatus;
  ptag: string;
  title: string;
  description: string;
  tags: string[];
  links?: ProjectLink[];
  note?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  problem: string;
  contribution: string;
  need: string;
  decision: string;
  result: string;
  skills: string[];
  links: ProjectLink[];
  illustration: string;
};

export type ExperienceItem = {
  logo: string;
  date: string;
  title: string;
  org: string;
  desc: string;
};

export type EducationItem = {
  date: string;
  title: string;
  org: string;
  desc: string;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  languages: string;
  bio: string;
  email: string;
  whatsapp: string;
  whatsappHref: string;
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  cv: string;
};

export type Content = {
  nav: NavItem[];
  skillsModules: SkillModule[];
  projects: Project[];
  caseStudies: CaseStudy[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  profile: Profile;
  ui: {
    sidebar: {
      shortRole: string;
      downloadCv: string;
      openMenu: string;
    };
    home: {
      name: string;
      title: string;
      domains: string;
      lead: string;
      ctaProjects: string;
      ctaCv: string;
      featuredTitle: string;
      problemLabel: string;
      contributionLabel: string;
      caseCta: string;
    };
    about: {
      pageTag: string;
      h1: string;
      sub: string;
      contactTag: string;
      whatsappTitle: string;
      whatsappNote: string;
      openCta: string;
      emailTitle: string;
      writeCta: string;
      linkedinTitle: string;
      viewProfileCta: string;
      githubTitle: string;
      viewCodeCta: string;
      cvTitle: string;
      cvNote: string;
      downloadCta: string;
      factAvailableLabel: string;
      factAvailableValue: string;
      factDomainsLabel: string;
      factDomainsValue: string;
      factInterestLabel: string;
      factInterestValue: string;
      factLocationLabel: string;
      factLanguagesLabel: string;
    };
    services: {
      pageTag: string;
      h1: string;
      lead: string;
      benefits: { title: string; desc: string }[];
      outcomePrefix: string;
      outcomeStrong: string;
    };
    skills: {
      pageTag: string;
      h1: string;
      lead: string;
    };
    projects: {
      pageTag: string;
      h1: string;
      lead: string;
      caseCta: string;
    };
    experience: {
      pageTag: string;
      h1: string;
      educationTitle: string;
    };
    caseStudy: {
      back: string;
      need: string;
      contribution: string;
      decision: string;
      result: string;
      skills: string;
      links: string;
    };
    education: {
      pageTag: string;
      h1: string;
      certTitle: string;
    };
  };
};
