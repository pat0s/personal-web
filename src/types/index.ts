export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  employmentType?: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologiesAndTools?: string[];
}

export interface Education {
  degree: string;
  fieldOfStudy: string;
  faculty: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  achievements?: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}
