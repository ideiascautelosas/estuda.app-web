// The people behind the app, shown on /sobre and in FoundersBlock. Only what
// they confirmed goes here: an empty field is simply not rendered, so never
// fill one with an estimate. `approvals` takes one line per aprovação, e.g.
// "Órgão — Cargo (ano)", and `photo` a file in /public (e.g. "/flavio.jpg").
export interface Founder {
  name: string;
  role: string;
  bio: string;
  approvals: string[];
  photo: string | null;
  linkedin: string | null;
}

export const FOUNDERS: Founder[] = [
  { name: "Flavio Santos", role: "Cofundador", bio: "", approvals: [], photo: null, linkedin: null },
  { name: "Wendel Siqueira", role: "Cofundador", bio: "", approvals: [], photo: null, linkedin: null },
];

export const FOUNDER_NAMES = FOUNDERS.map((f) => f.name).join(" e ");

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return `${parts[0][0]}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`.toUpperCase();
}
