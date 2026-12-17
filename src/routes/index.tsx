import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { NeedSection } from "@/components/NeedSection";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { type Language, portfolioCopy } from "@/lib/portfolio-copy";

const siteUrl = "https://portfolio-santiago-editor.vercel.app/";
const socialImageUrl =
  "https://portfolio-santiago-editor.vercel.app/images/hero/reel-poster-1280.webp";
const description =
  "Premium video editor crafting stories for brands and creators. Selected work, reels, and contact.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santiago Editor - Premium video editor for brands and creators" },
      { name: "description", content: description },
      {
        property: "og:title",
        content: "Santiago Editor - Premium video editor for brands and creators",
      },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: socialImageUrl },
      { property: "og:image:width", content: "1280" },
      { property: "og:image:height", content: "720" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Santiago Editor - Premium video editor for brands and creators",
      },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImageUrl },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
  }),
  component: Index,
});

function Index() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = portfolioCopy[language];

  return (
    <main className="min-h-screen bg-background">
      <Hero copy={copy.hero} nav={copy.nav} language={language} onLanguageChange={setLanguage} />
      <NeedSection copy={copy.need} />
      <Work copy={copy.work} />
      <Services copy={copy.services} />
      <Contact copy={copy.contact} />
      <Footer copy={copy.footer} />
    </main>
  );
}
