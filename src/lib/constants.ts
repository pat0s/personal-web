import type {
  NavItem,
  Project,
  Experience,
  Education,
  SkillCategory,
  SocialLink,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
];

export const HERO = {
  name: "Patrik Sehnoutek",
  role: "Software Developer",
  tagline:
    "Building robust, scalable server-side systems that power modern applications.",
};

export const ABOUT = {
  title: "About Me",
  description: [
    "I'm a passionate software developer with 3+ years of experience designing and building scalable server-side applications and RESTful APIs.",
    "My work blends solid engineering fundamentals with creativity — from crafting web applications and backend services to developing and launching my own indie game. I enjoy tackling complex problems, architecting scalable solutions, and writing maintainable code that balances performance and reliability.",
    "When I’m not coding, I turn into a full athlete. I’m passionate about sports and staying active, which helps me maintain a strong balance between mind and body. You’ll most likely find me on the running track, in the gym, or on the football field.", 
],
};

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["PHP", "TypeScript", "JavaScript", "C#", "SQL", "Python"],
  },
  {
    name: "Backend Frameworks",
    skills: ["Symfony", "Nette", "ASP.NET Core"],
  },
  {
    name: "Databases",
    skills: ["Oracle", "PostgreSQL", "Redis", "MySQL", "Elasticsearch"],
  },
  {
    name: "DevOps & Cloud",
    skills: ["Docker", "Podman", "CI/CD", "Terraform"],
  },
  {
    name: "Tools & Practices",
    skills: ["Git", "REST APIs", "GraphQL", "Microservices"],
  },
  {
    name: "Frontend (Familiar)",
    skills: ["React", "Next.js", "Bootstrap", "Tailwind CSS", "HTML/CSS"],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Authentication Infrastructure at BUT",
    description: "Authentication infrastructure composed of an authentication server and an IDM application. Developed in PHP with support for OAuth 2.0, OpenID Connect, and SAML, featuring MFA, passwordless authentication, and user identity management.",
    techStack: ["PHP", "Symfony", "OAuth 2.0", "OpenID Connect", "SAML"],
    liveUrl: "https://id.vut.cz.cz/",
  },
  {
    title: "Our Past",
    description:
      "Story-driven first-person adventure game focused on exploration and puzzle-solving. Built with Unity and C#, featuring hand-crafted environments and a compelling narrative.",
    techStack: ["Unity", "C#", "Blender"],
    liveUrl: "https://store.steampowered.com/app/1376300/Our_Past",
  },
  {
    title: "JINAG Hackathon 2023",
    description:
      "Modern landing page for JINAG Hackathon 2023. Focused on performance and visual appeal. Implemented animations and interactive elements to enhance user experience.",
    techStack: ["HTML", "Sass", "LottieFiles", "JavaScript","Vite.js"],
  },
  {
    title: "Dny AI 2022",
    description:
      "Scalable event landing page for Dny AI conference. Built with a focus on performance and SEO. Automatic deployment using CI/CD pipelines.",
    techStack: ["HTML", "Sass", "JavaScript", "PHP", "CI/CD"],
    liveUrl: "https://2022.dny-ai.cz/",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    title: "Software Developer",
    company: "CIS Brno University of Technology",
    location: "Brno, Czech Republic",
    startDate: "Jan 2023",
    endDate: "Present",
    description: [
      "Develop authentication server which supports OAuth 2.0 / OpenID Connect and SAML",
      "Integrate multi-factor authentication and passwordless login",
      "Maintain wiki.js instances (upgrades and patches) and MediaWiki",
      "Upgrade and maintain servers",
    ],
    technologiesAndTools: [
      "PHP",
      "Symfony",
      "JavaScript",
      "React",
      "Docker",
      "OAuth 2.0",
      "OpenID Connect",
      "SAML",
      "Shell scripting",
      "MediaWiki",
      "Wiki.js",
    ],
  },
  {
    title: "Web Developer",
    company: "CIS Brno University of Technology",
    location: "Brno, Czech Republic",
    employmentType: "Part-time",
    startDate: "Jun 2022",
    endDate: "May 2023",
    description: [
      "Programmed and developed new and existing modules",
      "Followed the MVC pattern and designed/implemented new models",
      "Created and tested SQL queries",
      "Collaborated in team-based development",
    ],
    technologiesAndTools: ["PHP", "MVC", "SQL", "Nette", "Bootstrap", "Git"],
  },
];

export const EDUCATION: Education[] = [
    {
    degree: "Master's Degree",
    fieldOfStudy: "Software Engineering - Design & Development of Software Systems",
    faculty: "Faculty of Informatics",
    institution: "Masaryk University",
    location: "Brno, Czech Republic",
    startDate: "2023",
    endDate: "2026",
    achievements: [
      "Thesis: Existing System Multi-Factor Authentication Integration",
    ],
  },
  {
    degree: "Bachelor's Degree",
    fieldOfStudy: "Information Technology",
    faculty: "Faculty of Information Technology",
    institution: "Brno University of Technology",
    location: "Brno, Czech Republic",
    startDate: "2020",
    endDate: "2023",
    achievements: [
      "Thesis: BUT IS Modules for PhD Study Agenda",
      "Member of the Knowledge Technology Research Group (KNOT)"
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/pat0s",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/patrik-sehnoutek",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:patriksehnoutek@gmail.com",
    icon: "mail",
  },
];
