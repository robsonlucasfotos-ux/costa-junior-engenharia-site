import type { Metadata } from "next";
import { siteBrand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${siteBrand.shortName}`,
  description: `Saiba como a ${siteBrand.name} coleta, usa e protege seus dados pessoais.`,
};

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <section style={{ background: "var(--color-graphite)", paddingTop: "9rem", paddingBottom: "3rem" }}>
        <div className="container">
          <h1 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2.25rem", color: "white", marginBottom: "0.625rem" }}>
            Política de Privacidade
          </h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>
            Última atualização: 18 de março de 2026
          </p>
        </div>
      </section>

      <section style={{ paddingBlock: "4rem", background: "white" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <div style={{ fontSize: "0.9375rem", color: "var(--color-dark-gray)", lineHeight: 1.8 }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>1. Introdução</h2>
            <p>A {siteBrand.name} (&quot;nós&quot;, &quot;nosso&quot;) está comprometida com a proteção dos seus dados pessoais. Esta Política de Privacidade explica como coletamos, usamos e protegemos as informações fornecidas ao acessar nosso site ou ao solicitar nossos serviços.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>2. Dados Coletados</h2>
            <p>Podemos coletar os seguintes dados:</p>
            <ul style={{ paddingLeft: "1.5rem", marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><strong>Dados de identificação:</strong> nome completo, e-mail, telefone.</li>
              <li><strong>Dados de projeto:</strong> informações sobre o serviço ou obra de interesse.</li>
              <li><strong>Dados navegacionais:</strong> páginas visitadas, tempo de sessão (via cookies analíticos).</li>
            </ul>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>3. Finalidade do Uso</h2>
            <p>Utilizamos seus dados exclusivamente para:</p>
            <ul style={{ paddingLeft: "1.5rem", marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>Responder a solicitações de orçamento e contato.</li>
              <li>Enviar informações relevantes sobre serviços contratados.</li>
              <li>Aprimorar a experiência de navegação no site.</li>
            </ul>
            <p style={{ marginTop: "0.75rem" }}>Seus dados <strong>não serão vendidos, alugados ou compartilhados</strong> com terceiros sem sua autorização, exceto quando exigido por lei.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>4. Cookies</h2>
            <p>Utilizamos cookies para fins analíticos (Google Analytics ou similar) com o objetivo de entender como nosso site é utilizado. Nenhum cookie é usado para fins de publicidade comportamental sem consentimento explícito.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>5. Segurança</h2>
            <p>Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, perda ou divulgação indevida.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>6. Seus Direitos (LGPD)</h2>
            <p>Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem direito a:</p>
            <ul style={{ paddingLeft: "1.5rem", marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>Acessar, corrigir ou excluir seus dados.</li>
              <li>Revogar consentimentos anteriormente concedidos.</li>
              <li>Solicitar portabilidade de dados.</li>
            </ul>
            <p style={{ marginTop: "0.75rem" }}>Para exercer esses direitos, entre em contato por <a href="mailto:contato@costaengenharia.com.br" style={{ color: "var(--color-petrol)", textDecoration: "underline" }}>contato@costaengenharia.com.br</a>.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>7. Alterações</h2>
            <p>Esta política pode ser atualizada periodicamente. Recomendamos revisar esta página regularmente. A data da última atualização está indicada no topo deste documento.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>8. Contato</h2>
            <p>Para dúvidas sobre esta política: <a href="mailto:contato@costaengenharia.com.br" style={{ color: "var(--color-petrol)", textDecoration: "underline" }}>contato@costaengenharia.com.br</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
