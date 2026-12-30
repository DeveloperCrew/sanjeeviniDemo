import { en } from "./locales/en";
import { hi } from "./locales/hi";
import { mr } from "./locales/mr";

export const languages = { en: "English", mr: "मराठी", hi: "हिंदी" };
export type Language = keyof typeof languages;
export type LocalizedText = Record<Language, string>;
export const translations = { en, mr, hi };

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && Object.hasOwn(languages, value);
}
