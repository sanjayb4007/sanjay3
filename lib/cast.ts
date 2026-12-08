/**
 * One fictional cast, reused across every section so the site tells a single
 * continuous story. No real company or person is referenced anywhere.
 */

export const STAGE_KEYS = ["listen", "win", "reach", "care", "grow"] as const;
export type StageKey = (typeof STAGE_KEYS)[number];

/**
 * Everyone the story can name.
 *
 * The two founder slots take the founders' own photographs, so they have no
 * invented name: they carry a placeholder until those are supplied.
 */
export const PERSON_IDS = [
  "priya",
  "daniel",
  "mei",
  "tomas",
  "aisha",
  "sara",
  "marcus",
  "founder-1",
  "founder-2",
] as const;

export type PersonId = (typeof PERSON_IDS)[number];

export type Person = {
  id: PersonId;
  name: string;
  first: string;
  role: string;
  stage: StageKey;
  /** How this seat says what Maeosan does for them. Used on /solutions. */
  line?: string;
  /** True while the real name and photograph are still to come. */
  placeholder?: true;
};

/**
 * Initials for the fallback frame. Two letters from a two-part name, one
 * otherwise, so "Co-founder" does not come out as "C-".
 */
export function initialsOf(person: Person): string {
  const parts = person.name.split(/[\s-]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0]![0]! + parts[1]![0]!).toUpperCase();
  return (parts[0]?.[0] ?? "?").toUpperCase();
}

/** The accessible name for a photograph of this person. */
export function altOf(person: Person): string {
  return `${person.name}, ${person.role}`;
}

export const PEOPLE: Record<PersonId, Person> = {
  priya: {
    id: "priya",
    name: "Priya Raman",
    first: "Priya",
    role: "Head of Operations at Northwind Freight",
    stage: "listen",
  },
  daniel: {
    id: "daniel",
    name: "Daniel Okafor",
    first: "Daniel",
    role: "Account Executive",
    stage: "win",
    line: "Walk into every call already briefed.",
  },
  mei: {
    id: "mei",
    name: "Mei Lin",
    first: "Mei",
    role: "Onboarding Lead",
    stage: "listen",
    line: "Know every account without living in the CRM.",
  },
  tomas: {
    id: "tomas",
    name: "Tomás Reyes",
    first: "Tomás",
    role: "Support Engineer",
    stage: "care",
    line: "See what was promised before you reply.",
  },
  aisha: {
    id: "aisha",
    name: "Aisha Bello",
    first: "Aisha",
    role: "Customer Success Manager",
    stage: "grow",
    line: "Spot risk and expansion before renewal week.",
  },
  sara: {
    id: "sara",
    name: "Sara Kim",
    first: "Sara",
    role: "Growth Marketer",
    stage: "reach",
    line: "One source of truth, no glue code.",
  },
  marcus: {
    id: "marcus",
    name: "Marcus Hale",
    first: "Marcus",
    role: "VP Customer Ops at Kestrel Health",
    stage: "care",
  },
  "founder-1": {
    id: "founder-1",
    name: "Co-founder",
    first: "Co-founder",
    role: "Co-founder at Maeosan",
    stage: "listen",
    placeholder: true,
  },
  "founder-2": {
    id: "founder-2",
    name: "Co-founder",
    first: "Co-founder",
    role: "Co-founder at Maeosan",
    stage: "win",
    placeholder: true,
  },
};


/**
 * The five seats that touch a customer most, in lifecycle order. These are
 * characters in a product scenario, not a staff list: nobody here endorses
 * anything, they are shown doing the job the product is for.
 */
export const SEATS: PersonId[] = ["mei", "daniel", "sara", "tomas", "aisha"];
export const ALL_PEOPLE: PersonId[] = ["mei", "daniel", "sara", "tomas", "aisha", "priya"];

export const CUSTOMER = {
  person: PEOPLE.priya,
  company: "Northwind Freight",
  meta: "240 seats · Rotterdam",
  seats: 240,
  activeSeats: 212,
  arr: "$86,400",
  health: 86,
  renewalDays: 41,
} as const;

/** The second account. Smaller and earlier, so the story is not one logo. */
export const KESTREL = {
  person: PEOPLE.marcus,
  company: "Kestrel Health",
  meta: "85 seats · Austin",
  stage: "Series A health-tech",
  seats: 85,
  activeSeats: 74,
  arr: "$31,200",
  health: 72,
  renewalDays: 118,
} as const;

/** Named accounts in flight. Plain text, never a real company. */
export const PROSPECTS = [
  "Halden Robotics",
  "Brightwater Logistics",
  "Orvane Systems",
  "Pelican Pay",
  "Tessel Bio",
] as const;

/** The story thread. Chapter 4 is the payoff moment. */
export type Chapter = {
  id: number;
  stage: StageKey;
  date: string;
  label: string;
  summary: string;
  by: PersonId;
  /** Shown on mobile, where only chapters 1, 4 and 5 appear. */
  mobile: boolean;
};

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    stage: "listen",
    date: "Mar 4",
    label: "Discovery call",
    summary: "“We can’t roll out in Europe without EU data residency.”",
    by: "daniel",
    mobile: true,
  },
  {
    id: 2,
    stage: "win",
    date: "Mar 19",
    label: "Proposal",
    summary: "Daniel commits: EU residency included, clause 7.2.",
    by: "daniel",
    mobile: false,
  },
  {
    id: 3,
    stage: "listen",
    date: "May 6",
    label: "Onboarding",
    summary: "Mei sets up the Hamburg team, 40 seats.",
    by: "mei",
    mobile: false,
  },
  {
    id: 4,
    stage: "care",
    date: "Aug 12",
    label: "Support",
    summary: "Priya asks to enable EU residency. Resolved in 3 min.",
    by: "tomas",
    mobile: true,
  },
  {
    id: 5,
    stage: "grow",
    date: "Nov 2",
    label: "Renewal",
    summary: "Health 86. Lisbon team, +60 seats. Aisha brings it to renewal.",
    by: "aisha",
    mobile: true,
  },
];

/** The AI brief, shared by the hero spine and the Care product panel. */
export const AI_BRIEF = {
  promise: "Promised by Daniel",
  source: "Mar 4 call, 12:41",
  clause: "Contract §7.2",
  fix: "Enable region eu-central for workspace NWF-EU.",
} as const;

export const STAGES: Array<{
  key: StageKey;
  name: string;
  desc: string;
}> = [
  {
    key: "listen",
    name: "Listen",
    desc: "Connect email, calendar, calls and chat. Every person and company builds itself. No forms.",
  },
  {
    key: "win",
    name: "Win",
    desc: "Reach out when buying signals spike. Meetings write their own notes. Every deal shows its next step.",
  },
  {
    key: "reach",
    name: "Reach",
    desc: "Personal follow-ups at scale. AI drafts. You approve. Replies tracked.",
  },
  {
    key: "care",
    name: "Care",
    desc: "Every channel in one inbox. AI resolves the simple. Hard cases go to a human, with the whole story attached.",
  },
  {
    key: "grow",
    name: "Grow",
    desc: "Health, usage and risk on every account. What customers actually do decides who you talk to next.",
  },
];

