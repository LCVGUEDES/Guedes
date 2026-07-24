import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guedes Personas — Personas para o varejo",
  description: "Crie personas estratégicas para campanhas do varejo supermercadista.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Guedes Personas",
    description: "Dados que viram histórias. Histórias que vendem.",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Guedes Personas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guedes Personas",
    description: "Dados que viram histórias. Histórias que vendem.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
