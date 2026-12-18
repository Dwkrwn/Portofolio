export interface SiteConfig extends HeaderProps {
  title: string;
  description: string;
  lang: string;
  author: string;
  socialLinks: { text: string; href: string }[];
  socialImage: string;
  canonicalURL?: string;
}

export interface SiteContent {
  hero: HeroProps;
  experience: ExperienceProps[];
  projects: ProjectProps[];
  about: AboutProps;
  contact: ContactProps;
}

export interface SkillItem {
  name: string;
  icon: string;
  invertInDark?: boolean;
}

export interface HeroProps {
  greetingPrefix?: string;
  greetingSuffix?: string;
  name: string;
  specialty: string;
  summary: string;
  email: string;
  avatar?: string;
  skills?: SkillItem[];
}

export interface ExperienceProps {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  summary?: string | string[];
}

export type ProjectCategory = "website" | "mobile";

export interface ProjectProps {
  name: string;
  category: ProjectCategory;
  summary: string;
  image?: string;
  techStack?: string[];
  linkPreview?: string;
  linkSource?: string;
}

export interface AboutProps {
  description: string;
  image: string;
}

export interface ContactProps {
  title: string;
  subtitle: string;
  description: string;
  email: string;
  whatsapp: string;
}

export interface HeaderProps {
  siteLogo: string;
  navLinks: { text: string; href: string }[];
}
