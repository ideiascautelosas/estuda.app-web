import { WaitlistForm } from "@/components/WaitlistForm";
import { formatISODate } from "@/lib/simulados";
import type { UpcomingPackage } from "@/lib/upcoming";

// Packages in preparation: the edital's facts and a "me avise", no price and
// no buy button until the package is published.
export function UpcomingPackages({ items, placement }: { items: UpcomingPackage[]; placement: string }) {
  if (items.length === 0) return null;
  const { concurso, banca, url } = items[0];
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-14">
      <div className="text-center">
        <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-amber-800">Em preparação</span>
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">Simulados para a {concurso}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Simulados inéditos no formato da prova do {banca}, um pacote para cada cargo. Deixe seu contato e avisamos quando saírem.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((u) => (
          <article key={u.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-surface p-6">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{u.facts.sigla} · {u.banca}</span>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">{u.cargo}</h3>
            <dl className="flex flex-col gap-2 text-sm">
              <Row label="Prova objetiva" value={formatISODate(u.facts.prova)} />
              <Row label="Formato" value={u.facts.formato} />
              <Row label="Vagas" value={u.facts.vagas} />
              <Row label="Remuneração" value={u.facts.remuneracao} />
            </dl>
            <p className="mt-auto border-t border-slate-100 pt-3 text-[13px] leading-relaxed text-slate-500">{u.facts.disciplinas.slice(0, 5).map(([nome]) => nome).join(" · ")} e outras</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <WaitlistForm placement={placement} subject="simulados" />
      </div>
      <p className="mt-6 text-center text-[13px] text-slate-500">
        Datas previstas no edital, sujeitas a alteração. Fonte:{" "}
        <a href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-700 underline underline-offset-2">
          página oficial do concurso no {banca}
        </a>
        . O estuda.app não tem vínculo com a banca nem com o órgão.
      </p>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
