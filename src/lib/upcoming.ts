import { PACKAGE_FACTS, isPastProva, type PackageFacts } from "@/lib/simulados";

// Concursos whose simulado packages are being prepared: shown on /simulados
// and on the pre-launch page until the package itself is published, and only
// while the prova is still ahead. Their facts live in PACKAGE_FACTS, under the
// id the package will be published with.
export interface UpcomingPackage {
  id: string;
  concurso: string;
  cargo: string;
  banca: string;
  url: string; // the concurso's official page
  facts: PackageFacts;
}

const PC_PE = {
  concurso: "Polícia Civil de Pernambuco",
  banca: "Cebraspe",
  url: "https://www.cebraspe.org.br/concursos/PC_PE_26",
} as const;

const UPCOMING: UpcomingPackage[] = [
  { ...PC_PE, id: "pc-pe-2026-agente", cargo: "Agente de Polícia" },
  { ...PC_PE, id: "pc-pe-2026-escrivao", cargo: "Escrivão de Polícia" },
  { ...PC_PE, id: "pc-pe-2026-delegado", cargo: "Delegado de Polícia" },
].map((u) => ({ ...u, facts: PACKAGE_FACTS[u.id] }));

// Still to come, and not already on sale as a published package.
export function upcomingPackages(publishedIds: string[] = []): UpcomingPackage[] {
  return UPCOMING.filter((u) => !isPastProva(u.facts.prova) && !publishedIds.includes(u.id));
}
