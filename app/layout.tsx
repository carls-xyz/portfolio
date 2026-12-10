import { Fira_Sans } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { UTILISATEUR_GITHUB } from "@/lib/github";
import { URL_SITE } from "@/lib/partage";
import { SCRIPT_THEME } from "@/components/layout/scriptTheme";
import { Analytics } from "@vercel/analytics/next";

// Fira Sans, la seule police du site (400 et 500), servie par Next sans requête à Google côté visiteur
const firaSans = Fira_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-fira-sans", display: "swap" });

export const metadata = {
  title: {
    // Every tab reads just "carls-xyz"; pages keep their own titles on the page itself
    default: "carls-xyz",
    template: "carls-xyz",
  },
  description: "Portfolio de développeur : agents, sites et applications.",
  // Absolute URLs for the share images (app/opengraph-image.tsx and per project)
  metadataBase: new URL(URL_SITE),
  openGraph: {
    siteName: "carls-xyz",
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script sets data-theme before React hydrates, hence the warning opt-out
    <html lang="fr" className={firaSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_THEME }} />
      </head>
      <body>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <Header github={`https://github.com/${UTILISATEUR_GITHUB}`} />
        <main id="contenu">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}