import type { RateId } from "./rates";
import type { translations } from "./translations";

export const directions =
  "https://www.google.com/maps/search/?api=1&query=Pune%2C+Maharashtra";

type Doctor = keyof typeof translations.en.doctors;
export const doctorProfiles = {
  kulkarni: { photo: "ananya-kulkarni", rateId: "opd" },
  deshmukh: { photo: "rohan-deshmukh", rateId: "child" },
  patwardhan: { photo: "suresh-patwardhan", rateId: "opd" },
} as const satisfies Record<Doctor, { photo: string; rateId: RateId }>;
export const doctorIds = Object.keys(doctorProfiles) as Doctor[];
