import { ClinicHome } from "./_components/clinic-home";
import { isLanguage } from "./_data/translations";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  return (
    <ClinicHome
      language={isLanguage(lang) ? lang : "en"}
      timestamp={Date.now()}
    />
  );
}
