export default async function LocaleHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <main className="container-page py-24">
      <p className="eyebrow text-brass-600">AKOK GROUP</p>
      <h1 className="mt-4 font-display text-4xl text-ink-900">
        {locale === "fr" ? "Site en construction" : "Site in progress"}
      </h1>
    </main>
  );
}
