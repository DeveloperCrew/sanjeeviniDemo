"use client";

import { ClinicProvider, type ClinicDefaults } from "./clinic";
import { Header, Hero } from "./ui";
import { About, Treatments, FirstVisit, Doctors, Rates } from "./care";
import { Rights, Location, Questions, PharmacyLicence, Footer } from "./visit";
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
