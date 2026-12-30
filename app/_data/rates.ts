import type { LocalizedText } from "./translations";

type Rate = {
  category: 0 | 1 | 2;
  amount: number;
  title: LocalizedText;
  note: LocalizedText;
};

export const rates = {
  opd: {
    category: 0,
    amount: 500,
    title: {
      en: "General consultation",
      mr: "सामान्य तपासणी",
      hi: "सामान्य परामर्श",
    },
    note: {
      en: "First visit, 15 minutes",
      mr: "पहिली भेट, 15 मिनिटे",
      hi: "पहली मुलाक़ात, 15 मिनट",
    },
  },
  fup: {
    category: 0,
    amount: 300,
    title: { en: "Follow-up visit", mr: "पुन्हा तपासणी", hi: "दोबारा परामर्श" },
    note: { en: "Within 7 days", mr: "7 दिवसांच्या आत", hi: "7 दिनों के अंदर" },
  },
  child: {
    category: 0,
    amount: 600,
    title: {
      en: "Child consultation",
      mr: "बालरोग तपासणी",
      hi: "बाल रोग परामर्श",
    },
    note: { en: "Up to 14 years", mr: "14 वर्षांपर्यंत", hi: "14 साल तक" },
  },
  home: {
    category: 0,
    amount: 1200,
    title: { en: "Home visit", mr: "घरी भेट", hi: "घर पर विज़िट" },
    note: { en: "Within 5 km", mr: "5 किमीच्या आत", hi: "5 किमी के अंदर" },
  },
  cbc: {
    category: 1,
    amount: 450,
    title: {
      en: "Blood test (CBC)",
      mr: "रक्त तपासणी (CBC)",
      hi: "रक्त जाँच (CBC)",
    },
    note: {
      en: "Report the same day",
      mr: "अहवाल त्याच दिवशी",
      hi: "रिपोर्ट उसी दिन",
    },
  },
  sugar: {
    category: 1,
    amount: 150,
    title: { en: "Blood sugar", mr: "रक्तातील साखर", hi: "ब्लड शुगर" },
    note: {
      en: "Fasting or after food",
      mr: "उपाशीपोटी किंवा जेवणानंतर",
      hi: "ख़ाली पेट या खाने के बाद",
    },
  },
  ecg: {
    category: 1,
    amount: 400,
    title: { en: "ECG", mr: "ईसीजी", hi: "ईसीजी" },
    note: {
      en: "With doctor’s report",
      mr: "डॉक्टरांच्या अहवालासह",
      hi: "डॉक्टर की रिपोर्ट के साथ",
    },
  },
  thy: {
    category: 1,
    amount: 550,
    title: { en: "Thyroid profile", mr: "थायरॉइड चाचणी", hi: "थायरॉइड जाँच" },
    note: { en: "T3, T4 and TSH", mr: "T3, T4 आणि TSH", hi: "T3, T4 और TSH" },
  },
  a1c: {
    category: 1,
    amount: 500,
    title: { en: "HbA1c", mr: "HbA1c", hi: "HbA1c" },
    note: {
      en: "3-month sugar average",
      mr: "3 महिन्यांची सरासरी साखर",
      hi: "3 महीने की औसत शुगर",
    },
  },
  lipid: {
    category: 1,
    amount: 600,
    title: { en: "Lipid profile", mr: "लिपिड प्रोफाइल", hi: "लिपिड प्रोफ़ाइल" },
    note: {
      en: "Cholesterol, after fasting",
      mr: "कोलेस्टेरॉल, उपाशीपोटी",
      hi: "कोलेस्ट्रॉल, ख़ाली पेट",
    },
  },
  lft: {
    category: 1,
    amount: 650,
    title: {
      en: "Liver test (LFT)",
      mr: "यकृत चाचणी (LFT)",
      hi: "लिवर जाँच (LFT)",
    },
    note: {
      en: "Report the same day",
      mr: "अहवाल त्याच दिवशी",
      hi: "रिपोर्ट उसी दिन",
    },
  },
  kft: {
    category: 1,
    amount: 650,
    title: {
      en: "Kidney test (KFT)",
      mr: "मूत्रपिंड चाचणी (KFT)",
      hi: "किडनी जाँच (KFT)",
    },
    note: {
      en: "Report the same day",
      mr: "अहवाल त्याच दिवशी",
      hi: "रिपोर्ट उसी दिन",
    },
  },
  urine: {
    category: 1,
    amount: 150,
    title: { en: "Urine test", mr: "लघवी चाचणी", hi: "यूरिन जाँच" },
    note: { en: "Routine", mr: "नियमित", hi: "सामान्य" },
  },
  vitd: {
    category: 1,
    amount: 1200,
    title: { en: "Vitamin D", mr: "व्हिटॅमिन डी", hi: "विटामिन डी" },
    note: {
      en: "Report in 2 days",
      mr: "अहवाल 2 दिवसांत",
      hi: "रिपोर्ट 2 दिन में",
    },
  },
  dress: {
    category: 2,
    amount: 250,
    title: {
      en: "Wound dressing",
      mr: "जखमेची मलमपट्टी",
      hi: "घाव की ड्रेसिंग",
    },
    note: { en: "Material included", mr: "साहित्यासह", hi: "सामग्री सहित" },
  },
  neb: {
    category: 2,
    amount: 200,
    title: { en: "Nebulisation", mr: "नेब्युलायझेशन", hi: "नेबुलाइज़ेशन" },
    note: { en: "Per session", mr: "प्रत्येक वेळी", hi: "प्रति बार" },
  },
  vac: {
    category: 2,
    amount: 350,
    title: { en: "Vaccination service", mr: "लसीकरण सेवा", hi: "टीकाकरण सेवा" },
    note: {
      en: "Vaccine cost separate",
      mr: "लसीचा खर्च वेगळा",
      hi: "टीके की क़ीमत अलग",
    },
  },
  iv: {
    category: 2,
    amount: 700,
    title: { en: "IV drip", mr: "सलाईन", hi: "ड्रिप" },
    note: { en: "Up to 2 hours", mr: "2 तासांपर्यंत", hi: "2 घंटे तक" },
  },
  inj: {
    category: 2,
    amount: 100,
    title: { en: "Injection", mr: "इंजेक्शन", hi: "इंजेक्शन" },
    note: {
      en: "Medicine cost separate",
      mr: "औषधाचा खर्च वेगळा",
      hi: "दवा की क़ीमत अलग",
    },
  },
  stitch: {
    category: 2,
    amount: 900,
    title: { en: "Stitches", mr: "टाके", hi: "टाँके" },
    note: { en: "Up to 5 stitches", mr: "5 टाक्यांपर्यंत", hi: "5 टाँकों तक" },
  },
  srem: {
    category: 2,
    amount: 300,
    title: { en: "Stitch removal", mr: "टाके काढणे", hi: "टाँके निकालना" },
    note: { en: "Dressing included", mr: "मलमपट्टीसह", hi: "ड्रेसिंग सहित" },
  },
  ear: {
    category: 2,
    amount: 500,
    title: { en: "Ear cleaning", mr: "कान साफ करणे", hi: "कान की सफ़ाई" },
    note: { en: "Both ears", mr: "दोन्ही कान", hi: "दोनों कान" },
  },
} satisfies Record<string, Rate>;

export type RateId = keyof typeof rates;
export const rateIds = Object.keys(rates) as RateId[];

export function formatPrice(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}
