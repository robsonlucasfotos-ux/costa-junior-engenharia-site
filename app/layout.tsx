import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Costa Engenharia | Arquitetura e Engenharia Civil",
  description:
    "Especialistas em projetos arquitetônicos, engenharia civil, cálculo estrutural e gestão de obras. Solicite um orçamento gratuito.",
  keywords:
    "arquitetura, engenharia civil, projetos, cálculo estrutural, obras, orçamento",
  openGraph: {
    title: "Costa Engenharia | Arquitetura e Engenharia Civil",
    description:
      "Especialistas em projetos arquitetônicos, engenharia civil, cálculo estrutural e gestão de obras.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Jost:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
