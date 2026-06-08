import type { Localized } from "./i18n";
import type { NeonColor } from "./tokens";

export type WorkCategory = "Art" | "Design" | "Code";

export interface Work {
  id: string;
  category: WorkCategory;
  color: NeonColor;
  /** 1 = standard tile, 2 = wide tile (spans two columns). */
  span: 1 | 2;
  /** CSS aspect-ratio for the gallery thumbnail, e.g. "16/9". */
  aspect: string;
  likes: string;
  views: string;
  title: Localized;
  tag: Localized;
  desc: Localized;
  /** Optional real image (e.g. /uploads/w1.svg); falls back to a placeholder. */
  image?: string;
}

export interface PersonaTag {
  label: Localized;
  color: NeonColor;
}

export interface Skill {
  label: Localized;
  value: number;
  color: NeonColor;
}

export type LinkKind = "insta" | "github" | "mail";

export interface SocialLink {
  kind: LinkKind;
  label: Localized;
  handle: Localized;
  href: string;
  /** "card" renders the dark/outline variant; otherwise a neon fill. */
  color: NeonColor | "card";
}

export interface ActivityItem {
  who: string;
  action: Localized;
  time: Localized;
  color: NeonColor;
}

export interface Profile {
  name: string;
  handle: string;
  avatarSlotId: string;
  avatarImage?: string;
  status: Localized;
  location: { label: Localized; tz: string };
  roles: Localized; // bilingual; each language is a "·"-free list joined in UI
  rolesList: { en: string[]; cn: string[] };
  bio: Localized;
  stats: { followers: string; works: string; since: string };
  vibe: { percent: number; label: Localized };
  est: string;
  version: string;
  tags: PersonaTag[];
}

export interface MockData {
  email: string;
  profile: Profile;
  currently: {
    title: Localized;
    progressPercent: number;
    playing: Localized;
    listening: Localized;
    basedIn: Localized;
  };
  nowPlaying: { track: string; artist: string; albumSlotId: string; albumImage?: string };
  latestDrop: { title: Localized; slotId: string; likes: string; views: string; image?: string };
  visitors: { count: string; delta: Localized };
  brainNote: { body: Localized; tags: { en: string[]; cn: string[] }; timeAgo: Localized };
  tools: string[];
  skills: Skill[];
  works: Work[];
  links: SocialLink[];
  commission: { open: boolean; slotsLeft: number; priceFrom: string; slotsPhrase: Localized };
  activity: ActivityItem[];
}
