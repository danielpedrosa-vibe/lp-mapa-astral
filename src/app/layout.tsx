import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { TrackingPixels } from "@/components/TrackingPixels";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mapa Astral da Alma | Descubra Seu Propósito em 48h",
  description: "Análise astrológica profissional de 50+ páginas com precisão de graus exatos. Multi-idioma (PT/EN/ES). Garantia 60 dias. R$ 97,00",
  keywords: "mapa astral, astrologia, autoconhecimento, mapa natal, signos, horóscopo personalizado",
  authors: [{ name: "Mapa Astral da Alma" }],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/moon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.svg',
  },
  openGraph: {
    title: "Mapa Astral da Alma | Descubra Seu Propósito em 48h",
    description: "Análise astrológica profissional de 50+ páginas com precisão de graus exatos. Multi-idioma (PT/EN/ES). Garantia 60 dias.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mapa Astral da Alma | Descubra Seu Propósito em 48h",
    description: "Análise astrológica profissional de 50+ páginas com precisão de graus exatos.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Schema.org JSON-LD for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "name": "Mapa Astral da Alma",
      "description": "Análise astrológica profissional de 50+ páginas com precisão de graus exatos. Multi-idioma (PT/EN/ES). Garantia 60 dias.",
      "image": "https://mapaastraldalma.com.br/og-image.jpg",
      "brand": {
        "@type": "Brand",
        "name": "Mapa Astral da Alma"
      },
      "offers": {
        "@type": "Offer",
        "price": "97.00",
        "priceCurrency": "BRL",
        "availability": "https://schema.org/InStock",
        "priceValidUntil": "2025-12-31"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "10374"
      }
    },
    {
      "@type": "Organization",
      "name": "Mapa Astral da Alma",
      "url": "https://mapaastraldalma.com.br",
      "logo": "https://mapaastraldalma.com.br/logo.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "contato@mapaastraldalma.com.br"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Como sei que é preciso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usamos as mesmas efemérides (tabelas astronômicas) que observatórios profissionais. Precisão de segundos de grau."
          }
        },
        {
          "@type": "Question",
          "name": "Quanto tempo para receber?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Entrega em até 48 horas úteis por email, em formato PDF de alta qualidade."
          }
        },
        {
          "@type": "Question",
          "name": "Posso parcelar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim! Aceitamos 12x de R$ 10,03 no cartão, PIX à vista ou Boleto à vista."
          }
        }
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      {/* Injetando JSON-LD diretamente no <html> para evitar o erro de hidratação no <head> */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <body
        className={`${playfair.variable} ${inter.variable} font-inter antialiased`}
      >
        <TrackingPixels />
        {children}
      </body>
    </html>
  );
}