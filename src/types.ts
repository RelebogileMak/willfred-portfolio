export type ProjectTone = "lime" | "violet" | "coral";

export type Project = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  tone: ProjectTone;
  preview: string;
  details: string[];
  link?: string;
};
