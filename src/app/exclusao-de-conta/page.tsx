import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL_INFO } from "@/lib/legal";
import { pageMetadata } from "@/lib/site";

// The account deletion URL Google Play asks for in the Data safety form.
// Keep it in step with DELETE /v1/profile/me (backend routers/profile.py).
export const metadata: Metadata = pageMetadata(
  "/exclusao-de-conta",
  "Exclusão de conta e dados | Estuda",
  "Como excluir sua conta do Estuda (estuda.app) e os dados ligados a ela.",
);

const MAILTO = `mailto:${LEGAL_INFO.supportEmail}?subject=${encodeURIComponent("Exclusão de conta - Estuda")}`;

export default function AccountDeletionPage() {
  return (
    <LegalPage
      title="Exclusão de conta e dados"
      description="Como excluir sua conta do app Estuda, operado por Ideias Cautelosas, e o que acontece com os seus dados."
      lastUpdated="27 de dezembro de 2026"
    >
      <section>
        <h2>1. Pelo aplicativo</h2>
        <ol>
          <li>Abra o Estuda e entre na sua conta.</li>
          <li>Toque na aba Perfil e vá até &quot;Conta e privacidade&quot;.</li>
          <li>Toque em &quot;Excluir minha conta&quot;, digite EXCLUIR e confirme.</li>
        </ol>
        <p>A exclusão é imediata e não pode ser desfeita.</p>
      </section>

      <section>
        <h2>2. Sem o aplicativo</h2>
        <p>
          Se você já desinstalou o app, escreva para <a href={MAILTO}>{LEGAL_INFO.supportEmail}</a> com o assunto &quot;Exclusão de
          conta&quot; e informe o telefone com DDD usado no cadastro. Podemos pedir uma confirmação de que o número é seu antes de excluir.
        </p>
      </section>

      <section>
        <h2>3. O que é apagado</h2>
        <ul>
          <li>cadastro: telefone, nome e preferências;</li>
          <li>concursos escolhidos, planos de estudo, metas e tempo de estudo;</li>
          <li>simulados, respostas e resultados;</li>
          <li>conversas com o Tutor IA e anotações dos resumos;</li>
          <li>notificações, dispositivos conectados e sessões.</li>
        </ul>
      </section>

      <section>
        <h2>4. O que pode ser mantido</h2>
        <p>
          Registros de pagamento ficam com quem processou a cobrança (Stripe, Apple ou Google) e podem ser mantidos pelo prazo exigido em
          lei. Eles não dão acesso à conta excluída.
        </p>
        <p>
          A lista de espera e a compra de pacotes de simulados no site usam o seu contato, não a conta do app. Para apagar esses dados,
          escreva para <a href={MAILTO}>{LEGAL_INFO.supportEmail}</a>.
        </p>
      </section>

      <section>
        <h2>5. Assinaturas</h2>
        <p>
          Uma assinatura feita no site é cancelada junto com a conta. Já a assinatura feita pela App Store ou pelo Google Play precisa ser
          cancelada na própria loja, nas configurações de assinaturas: excluir a conta não interrompe essa cobrança.
        </p>
      </section>
    </LegalPage>
  );
}
