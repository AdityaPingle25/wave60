"use client";

import { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { FreeLineup } from "./free-lineup";
import { SignalPool } from "./signal-pool";
import { WaveCalculator } from "./wave-calculator";
import { LaunchBlueprints } from "./launch-blueprints";
import { StudioWorkflow } from "./studio-workflow";
import { ForCreators } from "./for-creators";
import { WhoRunsWave60 } from "./who-runs-wave60";
import { BookingHub } from "./booking-hub";
import { Faq } from "./faq";
import { Policy } from "./policy";
import { Footer } from "./footer";
import { ENTERPRISE_OPTION } from "@/lib/data";

export function Wave60App() {
  const [selectedPackage, setSelectedPackage] = useState<string>(
    "Growth Wave ($950)"
  );
  const [selectedFormat, setSelectedFormat] = useState<string | undefined>(
    undefined
  );

  const handleSelectPackage = useCallback((packageValue: string) => {
    setSelectedPackage(packageValue);
    const target = document.getElementById("book-call");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleRequestLineup = useCallback(
    (formatName: string, tierValue: string) => {
      setSelectedFormat(formatName);
      setSelectedPackage(tierValue);
      const target = document.getElementById("free-lineup");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <Navbar />
        <main>
          <Hero />
          <FreeLineup selectedFormat={selectedFormat} />
          <SignalPool />
          <WaveCalculator />
          <LaunchBlueprints
            onRequestLineup={handleRequestLineup}
            onSelectEnterprise={() => handleSelectPackage(ENTERPRISE_OPTION)}
          />
          <StudioWorkflow />
          <ForCreators />
          <WhoRunsWave60 />
          <BookingHub
            selectedPackage={selectedPackage}
            onPackageChange={setSelectedPackage}
          />
          <Faq />
          <Policy />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
