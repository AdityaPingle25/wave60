"use client";

import { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { SignalPool } from "./signal-pool";
import { WaveCalculator } from "./wave-calculator";
import { LaunchBlueprints } from "./launch-blueprints";
import { StudioWorkflow } from "./studio-workflow";
import { Pricing } from "./pricing";
import { BookingHub } from "./booking-hub";
import { Faq } from "./faq";
import { Policy } from "./policy";
import { Footer } from "./footer";

export function Wave60App() {
  const [selectedPackage, setSelectedPackage] = useState<string>(
    "Growth Wave ($950)"
  );

  const handleSelectPackage = useCallback((packageValue: string) => {
    setSelectedPackage(packageValue);
    const target = document.getElementById("book-call");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07080A] text-[#F4F6F8]">
        <Navbar />
        <main>
          <Hero />
          <SignalPool />
          <WaveCalculator />
          <LaunchBlueprints onSelectTier={handleSelectPackage} />
          <StudioWorkflow />
          <Pricing onSelectPackage={handleSelectPackage} />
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
