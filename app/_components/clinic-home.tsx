"use client";

import { ClinicProvider, type ClinicDefaults } from "../_lib/clinic-context";
import { Header } from "./header";
import { Hero } from "./hero";
import { About } from "./about";
import { Treatments } from "./treatments";
import { FirstVisit } from "./first-visit";
import { Doctors } from "./doctors";
import { Rates } from "./rates";
import { Rights } from "./rights";
import { Location } from "./location";
import { Questions } from "./questions";
import { PharmacyLicence } from "./pharmacy-licence";
import { Footer } from "./footer";
import { Dialogs } from "./dialogs";

export function ClinicHome(defaults: ClinicDefaults) {
  return (
    <ClinicProvider defaults={defaults}>
      <div id="top" />
      <Header />
      <main>
        <Hero />
        <About />
        <Treatments />
        <FirstVisit />
        <Doctors />
        <Rates />
        <Rights />
        <Location />
        <Questions />
        <PharmacyLicence />
      </main>
      <Footer />
      <Dialogs />
    </ClinicProvider>
  );
}
