import type { Metadata } from "next";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/urbanist/800.css";
import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/600.css";
import "@fontsource/open-sans/700.css";
import "../components/sites/arol/arol.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aroldjoutsop.github.io/site-arol-djoutsop/"),
  title: "Le blog d'Arol Djoutsop · Sites, applications, Mobile Money et SEO",
  description:
    "Des articles concrets et sans jargon sur les sites web, les applications mobiles, le paiement Mobile Money, le référencement et l'IA, par Arol Djoutsop, ingénieur logiciel au Cameroun.",
  icons: { icon: "/sites/arol/img/favicon.png", apple: "/sites/arol/img/apple-touch-icon.png" },
  openGraph: {
    title: "Le blog d'Arol Djoutsop",
    description: "Sites, applications, Mobile Money, SEO et IA : des conseils concrets pour réussir vos projets numériques.",
    images: ["sites/arol/img/arol-hero.jpg"],
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
