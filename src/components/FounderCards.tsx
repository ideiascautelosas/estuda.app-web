import Image from "next/image";
import { FOUNDERS, initials } from "@/lib/founders";

export function FounderCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {FOUNDERS.map((f) => (
        <article key={f.name} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-4">
            {f.photo ? (
              <Image src={f.photo} alt={`Foto de ${f.name}`} width={72} height={72} className="h-18 w-18 rounded-full object-cover" />
            ) : (
              <span aria-hidden="true" className="flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-brand-light text-xl font-extrabold text-brand-dark dark:text-brand">
                {initials(f.name)}
              </span>
            )}
            <div>
              <h3 className="text-lg font-extrabold tracking-tight text-slate-900">{f.name}</h3>
              <p className="text-sm text-slate-500">{f.role} do estuda.app</p>
            </div>
          </div>
          {f.bio && <p className="text-base leading-relaxed text-slate-700">{f.bio}</p>}
          {f.approvals.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-brand">Aprovações</p>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm text-slate-700">
                {f.approvals.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          )}
          {f.linkedin && (
            <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand hover:text-brand-dark">
              LinkedIn de {f.name.split(" ")[0]}
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
