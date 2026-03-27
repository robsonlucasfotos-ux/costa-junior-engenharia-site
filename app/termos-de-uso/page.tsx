import type { Metadata } from "next";
import { siteBrand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Termos de Uso | ${siteBrand.shortName}`,
  description: `Leia os Termos de Uso do site da ${siteBrand.name}.`,
};

export default function TermosUsoPage() {
  return (
    <>
      <section style={{ background: "var(--color-graphite)", paddingTop: "9rem", paddingBottom: "3rem" }}>
        <div className="container">
          <h1 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2.25rem", color: "white", marginBottom: "0.625rem" }}>
            Termos de Uso
          </h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>
            Última atualização: 18 de março de 2026
          </p>
        </div>
      </section>

      <section style={{ paddingBlock: "4rem", background: "white" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <div style={{ fontSize: "0.9375rem", color: "var(--color-dark-gray)", lineHeight: 1.8 }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>1. Aceitação dos Termos</h2>
            <p>Ao acessar e utilizar o site da {siteBrand.name}, você concorda com os presentes Termos de Uso. Se não concordar com quaisquer das condições abaixo, recomendamos que não utilize nosso site.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>2. Uso do Site</h2>
            <p>O site da {siteBrand.name} é destinado exclusivamente a fins informativos e para facilitação do contato comercial. É vedado:</p>
            <ul style={{ paddingLeft: "1.5rem", marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li>Usar o site para fins ilegais ou não autorizados.</li>
              <li>Tentar acessar áreas restritas sem permissão.</li>
              <li>Reproduzir conteúdo sem autorização prévia da {siteBrand.name}.</li>
            </ul>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>3. Precisão das Informações</h2>
            <p>As informações publicadas neste site têm caráter informativo e não constituem consultoria técnica formal. As condições de qualquer serviço são definidas exclusivamente em contrato firmado entre as partes.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>4. Propriedade Intelectual</h2>
            <p>Todo o conteúdo deste site — textos, imagens, logotipos, projetos e materiais gráficos — é de propriedade da {siteBrand.name} ou licenciado para uso exclusivo, protegido pela legislação de direitos autorais. É proibida a reprodução sem autorização expressa.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>5. Links Externos</h2>
            <p>Este site pode conter links para sites de terceiros. Não somos responsáveis pelo conteúdo, privacidade ou práticas desses sites externos.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>6. Limitação de Responsabilidade</h2>
            <p>A {siteBrand.name} não se responsabiliza por danos diretos ou indiretos decorrentes do uso ou da incapacidade de uso deste site, incluindo interrupções, erros ou omissões no conteúdo.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>7. Modificações</h2>
            <p>Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações serão publicadas nesta página com atualização da data indicada no topo.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>8. Legislação Aplicável</h2>
            <p>Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca da sede da {siteBrand.name} para dirimir quaisquer conflitos.</p>

            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "1rem", marginTop: "2rem" }}>9. Contato</h2>
            <p>Para dúvidas sobre estes Termos: <a href="mailto:contato@costaengenharia.com.br" style={{ color: "var(--color-petrol)", textDecoration: "underline" }}>contato@costaengenharia.com.br</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
