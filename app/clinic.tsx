"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  type Language,
  type RateId,
  index,
  rates,
  translate,
  languages,
} from "./content";

type Sheet =
  { kind: "booking"; id: RateId } | { kind: "treatment"; item: number };
const timezone = "Asia/Kolkata";
export const localTime = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "numeric",
    minute: "numeric",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (name: string) => parts.find((p) => p.type === name)?.value;
  return {
    sunday: part("weekday") === "Sun",
    time: Number(part("hour")) + Number(part("minute")) / 60,
  };
};

export type ClinicDefaults = {
  language: Language;
  timestamp: number;
};

function useClinicState(defaults: ClinicDefaults) {
  const [language, setLanguage] = useState(defaults.language);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [notice, notify] = useState("");
  const [now, setNow] = useState(() => new Date(defaults.timestamp));
  const [category, setCategory] = useState(0);
  const [search, setSearch] = useState("");
  const [patient, setPatient] = useState("");
  const t = translate(language),
    ix = index[language],
    clinic = t.clinic;
  const locale = language + "-IN";
  const date = now.toLocaleDateString(locale, {
    timeZone: timezone,
    numberingSystem: "latn",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const hours = localTime(now).sunday ? "10 am – 1 pm" : t.hours_short;
  const money = (amount: number) => "₹" + amount.toLocaleString("en-IN");
  const rate = (id: RateId) => {
    const row = rates.find((r) => r[0] === id)!;
    const value = row[2];
    return {
      id,
      value,
      price: money(value),
      title: row[3][ix],
      note: row[4][ix],
      category: t.cats[row[1]],
    };
  };
  const doctors = [
    {
      name: t.d1,
      degree: t.d1q,
      timing: t.d1t,
      care: t.d1s,
      languages: t.d1l,
      photo: "ananya-kulkarni",
      id: "opd",
    },
    {
      name: t.d2,
      degree: t.d2q,
      timing: t.d2t,
      care: t.d2s,
      languages: t.d2l,
      photo: "rohan-deshmukh",
      id: "child",
    },
    {
      name: t.d3,
      degree: t.d3q,
      timing: t.d3t,
      care: t.d3s,
      languages: t.d3l,
      photo: "suresh-patwardhan",
      id: "opd",
    },
  ] as const;
  const links = {
    rates: t.nav_rates,
    doctors: t.nav_doctors,
    services: t.nav_services,
    bill: t.nav_bill,
    rights: t.nav_rights,
    inside: t.nav_inside,
    faq: t.nav_faq,
    visit: t.nav_visit,
  };
  function changeLanguage(l: Language) {
    setLanguage(l);
    try {
      localStorage.setItem("aarohi-language", l);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", l);
    history.replaceState(null, "", url);
  }
  function close() {
    setSheet(null);
  }
  function book(id: RateId = "opd") {
    setNow(new Date());
    setSheet({ kind: "booking", id });
  }
  function chooseCategory(i: number) {
    setSearch("");
    setCategory(i);
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    let lang = params.get("lang");
    try {
      lang ||= localStorage.getItem("aarohi-language");
    } catch {}
    if (lang && Object.hasOwn(languages, lang)) setLanguage(lang as Language);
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
    ix,
    language,
    changeLanguage,
    clinic,
    sheet,
    setSheet,
    close,
    book,
    doctors,
    links,
    rate,
    money,
    locale,
    date,
    now,
    hours,
    search,
    setSearch,
    category,
    chooseCategory,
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
  return useContext(Clinic)!;
}
