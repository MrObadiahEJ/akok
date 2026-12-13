import type { Metadata } from "next";

import "../globals.css";

const locales = ["en", "fr"] as const;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: "AKOK GROUP",
    template: "%s — AKOK GROUP",
  },
  description:
    "AKOK GROUP brings together real estate development, security services and social-impact initiatives.",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  return (
    <html lang={locale === "fr" ? "fr" : "en"}>
      <body>{children}</body>
    </html>
  );
}
