import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL_INFO } from "@/lib/legal";
import { pageMetadata } from "@/lib/site";

// The support URL App Store Connect and Google Play ask for.
export const metadata: Metadata = pageMetadata("/suporte", "Suporte | Estuda", "Ajuda e contato do estuda.app.");

export default function SupportPage() {
  return (
    <LegalPage
      eyebrow="Ajuda"
      title="Suporte"
      description="Precisa de ajuda com o Estuda? Veja os casos mais comuns ou fale com a gente."
      lastUpdated="27 de dezembro de 2026"
    >
      <section>
        <h2>Fale com a gente</h2>
        <p>
          Escreva para <a href={`mailto:${LEGAL_INFO.supportEmail}`}>{LEGAL_INFO.supportEmail}</a>. Para agilizar, conte qual é o seu aparelho e a
          versão do app.
        </p>
      </section>
      <section>
        <h2>Não recebi o código por SMS</h2>
        <p>Confira o DDD e o número, espere alguns minutos e peça um novo código. Se continuar sem receber, escreva para o suporte.</p>
      </section>
      <section>
        <h2>Encontrei um erro em uma questão</h2>
        <p>Use a opção de reportar problema na própria questão. Ela vai direto para a nossa revisão.</p>
      </section>
      <section>
        <h2>Assinatura e reembolso</h2>
        <p>
          Assinaturas feitas pela App Store ou pelo Google Play são gerenciadas na própria loja. Para as feitas no site, veja a{" "}
          <Link href="/politica-de-cancelamento">Política de Cancelamento</Link>.
        </p>
      </section>
      <section>
        <h2>Excluir minha conta</h2>
        <p>
          Veja o passo a passo em <Link href="/exclusao-de-conta">Exclusão de conta e dados</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
