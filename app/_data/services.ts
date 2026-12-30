import {
  Bandage,
  Droplet,
  FlaskConical,
  Syringe,
  Thermometer,
  type LucideIcon,
} from "lucide-react";
import type { doctorProfiles } from "./clinic";
import type { RateId } from "./rates";
import type { LocalizedText } from "./translations";

type Service = {
  title: LocalizedText;
  description: LocalizedText;
  rates: readonly [RateId, ...RateId[]];
  image: string;
  doctor: keyof typeof doctorProfiles | null;
  icon: LucideIcon | string;
};

export const services = [
  {
    title: {
      en: "Fever and infections",
      mr: "ताप आणि संसर्ग",
      hi: "बुखार और संक्रमण",
    },
    description: {
      en: "Fever, cough, stomach upset and dengue season checks.",
      mr: "ताप, खोकला, पोटदुखी आणि डेंग्यूच्या काळातील तपासणी.",
      hi: "बुखार, खाँसी, पेट की तकलीफ़ और डेंगू के मौसम की जाँच.",
    },
    rates: ["opd", "cbc", "urine"],
    image: "general",
    doctor: "kulkarni",
    icon: Thermometer,
  },
  {
    title: { en: "Diabetes", mr: "मधुमेह", hi: "डायबिटीज़" },
    description: {
      en: "Regular sugar checks, medicines and a food plan you can follow.",
      mr: "नियमित साखर तपासणी, औषधे आणि पाळता येईल असा आहार.",
      hi: "नियमित शुगर जाँच, दवाइयाँ और निभाने लायक़ खान-पान.",
    },
    rates: ["opd", "sugar", "a1c"],
    image: "checkup",
    doctor: "patwardhan",
    icon: Droplet,
  },
  {
    title: {
      en: "Blood pressure and heart",
      mr: "रक्तदाब आणि हृदय",
      hi: "ब्लड प्रेशर और दिल",
    },
    description: {
      en: "BP follow-up, ECG and cholesterol, all in one visit.",
      mr: "रक्तदाब, ईसीजी आणि कोलेस्टेरॉल, सर्व एकाच भेटीत.",
      hi: "ब्लड प्रेशर, ईसीजी और कोलेस्ट्रॉल, सब एक ही विज़िट में.",
    },
    rates: ["opd", "ecg", "lipid"],
    image: "heart",
    doctor: "patwardhan",
    icon: "cardiology",
  },
  {
    title: { en: "Child health", mr: "बालरोग", hi: "बच्चों की सेहत" },
    description: {
      en: "Growth checks, colds, asthma and feeding advice.",
      mr: "वाढीची तपासणी, सर्दी, दमा आणि आहाराचा सल्ला.",
      hi: "बढ़त की जाँच, सर्दी, दमा और खान-पान की सलाह.",
    },
    rates: ["child", "fup", "neb"],
    image: "child",
    doctor: "deshmukh",
    icon: "pediatrics",
  },
  {
    title: { en: "Vaccination", mr: "लसीकरण", hi: "टीकाकरण" },
    description: {
      en: "Vaccines for children and adults, with a reminder for the next dose.",
      mr: "मुले आणि प्रौढांसाठी लसी, पुढच्या डोसची आठवणही.",
      hi: "बच्चों और बड़ों के टीके, अगली ख़ुराक की याद के साथ.",
    },
    rates: ["vac", "child"],
    image: "care",
    doctor: "deshmukh",
    icon: Syringe,
  },
  {
    title: {
      en: "Women’s health",
      mr: "महिलांचे आरोग्य",
      hi: "महिला स्वास्थ्य",
    },
    description: {
      en: "Thyroid, anaemia, periods and routine check-ups.",
      mr: "थायरॉइड, रक्तक्षय, मासिक पाळी आणि नियमित तपासणी.",
      hi: "थायरॉइड, ख़ून की कमी, माहवारी और नियमित जाँच.",
    },
    rates: ["opd", "thy", "cbc"],
    image: "women",
    doctor: "kulkarni",
    icon: "womens-health",
  },
  {
    title: {
      en: "Blood and urine tests",
      mr: "रक्त आणि लघवी चाचण्या",
      hi: "ब्लड और यूरिन जाँच",
    },
    description: {
      en: "Samples taken here. Reports sent on WhatsApp.",
      mr: "नमुने येथेच घेतले जातात. अहवाल WhatsApp वर मिळतो.",
      hi: "सैंपल यहीं लिए जाते हैं. रिपोर्ट WhatsApp पर मिलती है.",
    },
    rates: ["cbc", "urine", "lft", "kft"],
    image: "blood",
    doctor: null,
    icon: FlaskConical,
  },
  {
    title: {
      en: "Wounds and small procedures",
      mr: "जखमा आणि छोटे उपचार",
      hi: "घाव और छोटे इलाज",
    },
    description: {
      en: "Dressing, stitches and ear cleaning, done the same day.",
      mr: "मलमपट्टी, टाके आणि कान साफ करणे, त्याच दिवशी.",
      hi: "ड्रेसिंग, टाँके और कान की सफ़ाई, उसी दिन.",
    },
    rates: ["dress", "stitch", "ear"],
    image: "skin",
    doctor: null,
    icon: Bandage,
  },
] as const satisfies readonly Service[];
