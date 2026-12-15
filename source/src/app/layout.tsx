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
  title: "Arol Djoutsop · Développeur web, mobile et IA au Cameroun",
  description:
    "Sites et applications web, applications mobiles, SEO, déploiement, design et IA. Arol Djoutsop construit des produits numériques qui durent, du concept à la mise en production.",
  icons: { icon: "/sites/arol/img/favicon.png", apple: "/sites/arol/img/apple-touch-icon.png" },
  openGraph: {
    title: "Arol Djoutsop · Développeur web, mobile et IA",
    description: "Des produits numériques qui durent, du concept à la mise en production.",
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
