import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { formatPrice, rates, type RateId } from "../_data/rates";
import { isLanguage, translations, type Language } from "../_data/translations";
import { clinicTimeZone, localTime } from "./clinic-time";

const languageKey = "sanjeevani-language";

type Sheet =
  { kind: "booking"; id: RateId } | { kind: "treatment"; item: number };

export type ClinicDefaults = {
  language: Language;
  timestamp: number;
};

function useClinicState(defaults: ClinicDefaults) {
  const [language, setLanguage] = useState(defaults.language);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [notice, notify] = useState("");
  const [now, setNow] = useState(() => new Date(defaults.timestamp));

  const [patient, setPatient] = useState("");
  const t = translations[language];
  const clinic = t.clinic;
  const locale = language + "-IN";
  const date = now.toLocaleDateString(locale, {
    timeZone: clinicTimeZone,
    numberingSystem: "latn",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const hours = localTime(now).sunday ? "10 am – 1 pm" : t.hoursShort;

  function rate(id: RateId) {
    const { amount, title, note, category } = rates[id];
    return {
      value: amount,
      price: formatPrice(amount),
      title: title[language],
      note: note[language],
      category: t.categories[category],
    };
  }

  const links = {
    rates: t.navRates,
    doctors: t.navDoctors,
    services: t.navServices,
    bill: t.navBill,
    rights: t.navRights,
    inside: t.navInside,
    faq: t.navFaq,
    visit: t.navVisit,
  };
  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    try {
      localStorage.setItem(languageKey, nextLanguage);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", nextLanguage);
    history.replaceState(null, "", url);
  }
  function close() {
    setSheet(null);
  }
  function book(id: RateId = "opd") {
    setNow(new Date());
    setSheet({ kind: "booking", id });
  }

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    let lang = params.get("lang");
    try {
      // Read preferences saved before the clinic was renamed.
      lang ||=
        localStorage.getItem(languageKey) ??
        localStorage.getItem("aarohi-language");
    } catch {}
    if (isLanguage(lang)) setLanguage(lang);
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => notify(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);
  return {
    t,
    language,
    changeLanguage,
    clinic,
    sheet,
    setSheet,
    close,
    book,
    links,
    rate,
    locale,
    date,
    now,
    hours,
    notice,
    notify,
    patient,
    setPatient,
  };
}
const Clinic = createContext<ReturnType<typeof useClinicState> | null>(null);

export function ClinicProvider({
  children,
  defaults,
}: {
  children: ReactNode;
  defaults: ClinicDefaults;
}) {
  const value = useClinicState(defaults);
  return (
    <Clinic.Provider value={value}>
      <title>{value.clinic + ", " + value.t.place}</title>
      <div lang={value.language}>{children}</div>
    </Clinic.Provider>
  );
}

export function useClinic() {
  const clinic = useContext(Clinic);
  if (!clinic) throw new Error("useClinic must be used inside ClinicProvider");
  return clinic;
}
