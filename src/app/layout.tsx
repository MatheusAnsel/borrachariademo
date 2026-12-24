import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { SITE_URL, bases, empresa } from "@/lib/dados";

const descricao = `${empresa.nome}: troca e conserto de pneu no local, carga de bateria e reboque. ${empresa.horario}. WhatsApp: ${empresa.telefoneExibicao}.`;
const chamada = "Pneu furou? A gente vai até você.";
const titulo = `${empresa.nome} | Borracharia Móvel`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: titulo,
  description: descricao,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/img/favicon-32-escuro.png", sizes: "32x32", type: "image/png" },
      { url: "/img/icon-512-escuro.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/img/apple-touch-icon-escuro.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: empresa.nome,
    url: "/",
    title: titulo,
    description: chamada,
    images: [
      {
        url: "/img/og.jpg",
        width: 1200,
        height: 630,
        alt: `${empresa.nome}: ${chamada}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: chamada,
    images: ["/img/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

// Sem aggregateRating: só declare nota no schema.org com dados reais do cliente.
const montarDadosEstruturados = () => ({
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: empresa.nome,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/img/og.jpg`,
  logo: `${SITE_URL}/img/logo.png`,
  telephone: empresa.telefoneLink.replace("tel:", ""),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "18:00",
  },
  sameAs: [empresa.instagram],
  areaServed: bases.flatMap((b) => b.bairros),
  address: bases.map((b) => ({ "@type": "PostalAddress", streetAddress: b.endereco, addressCountry: "BR" })),
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Antes de desenhar a página: aplica o tema salvo (sem piscar) e liga as animações, a menos que o visitante peça menos movimento. Se o JavaScript do site não carregar em 4s, as animações são desligadas para nada ficar escondido. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("tema")==="claro"){document.documentElement.dataset.tema="claro";document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#ffffff")}}catch(e){}if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("anima");setTimeout(function(){if(!window.__animacoes)document.documentElement.classList.remove("anima")},4000)}`,
          }}
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(montarDadosEstruturados()) }}
        />
      </body>
    </html>
  );
}
