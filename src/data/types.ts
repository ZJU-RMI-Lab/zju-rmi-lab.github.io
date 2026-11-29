export type ResearchId = 'locomotion' | 'navigation' | 'manipulation' | 'whole-body' | 'control';

export interface Publication {
  id: string;
  title: string;
  /** Earlier public fragment IDs remain supported after a record is renamed. */
  aliases?: string[];
  authors: string[];
  year: number;
  /** Publication date, or first preprint date; keep the precision of the source. */
  date: string;
  /** Author-confirmed relative chronology when a month is known but the exact day is not. */
  newerThan?: string[];
  venue: string;
  summary: string;
  /** Chinese summary, maintained next to the original English. */
  summaryZh: string;
  /** One primary topic per paper; [] keeps historical work in Publications only. */
  topics: [] | [ResearchId];
  paper?: string;
  pdf?: string;
  supplement?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  video?: string;
  code?: string;
  project?: string;
  citation: string;
  doi?: string;
  keywords?: string[];
  sources?: string[];
  status?: 'published' | 'accepted' | 'preprint' | 'editorial' | 'template';
}

export interface ResearchArea {
  id: ResearchId;
  title: string;
  titleZh: string;
  shortTitle: string;
  shortTitleZh: string;
  description: string;
  descriptionZh: string;
  publications: string[];
}

export type IconName = 'paper' | 'video' | 'website' | 'email' | 'scholar' | 'cite' | 'github';

export interface PersonLink {
  label: string;
  labelZh: string;
  icon: IconName;
  href?: string;
}

export interface Person {
  name: string;
  role?: string;
  roleZh?: string;
  bio?: string;
  bioZh?: string;
  image?: string;
  /** Square crop in original-image pixels; the source photo is kept intact. */
  imageCrop?: { x: number; y: number; size: number; width: number; height: number };
  year?: number;
  interests?: string;
  interestsZh?: string;
  links: PersonLink[];
  isPlaceholder?: boolean;
}

export interface PeopleGroup {
  id: string;
  title: string;
  titleZh: string;
  members: Person[];
}

export interface Alumnus {
  name: string;
  /** YYYY or YYYY-MM. Omit an unreadable or unrecorded date. */
  startDate?: string;
  endDate?: string;
  /** Leave blank when the degree cannot be established. */
  degree?: 'master' | 'phd';
  degreeBasis?: 'confirmed' | 'duration';
}
