// Shared types for the portfolio data layer

import type { IconType } from "react-icons";

export type Theme = "light" | "dark";

export interface MapIcon {
  icon: IconType;
  color: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  about: string;
  contactMessage: string;
  socialMessage: string;
  email: string;
  location: string;
  repoUrl: string;
  version: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  description: string;
  roles?: string[];
  tags: string[];
  repoUrl?: string;
  developing?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  startLabel: string;
  endLabel: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
