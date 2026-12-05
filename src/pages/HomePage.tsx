import React from 'react';
import { IntelligentHiveHero } from '../components/hive/IntelligentHiveHero';
import { CapabilityIndexSection } from '../components/home/CapabilityIndexSection';
import { AgencyImpactSection } from '../components/home/AgencyImpactSection';
import { OurExpertiseSection } from '../components/home/OurExpertiseSection';
import { BwiseApproachSection } from '../components/home/BwiseApproachSection';
import { HomeClosingSection } from '../components/home/HomeClosingSection';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-honeycomb-pattern relative overflow-hidden">
      {/* =====================================================================
          1. SCOPED DARK SECTION ONLY: "THE INTELLIGENT HIVE" HERO
         ===================================================================== */}
      <div data-theme="dark" className="bg-cyber-hive text-white relative overflow-hidden">
        <IntelligentHiveHero />
      </div>

      {/* =====================================================================
          2. THE BWISE CAPABILITY INDEX (THE HIVE APERTURE)
         ===================================================================== */}
      <CapabilityIndexSection />

      {/* =====================================================================
          3. THE GLOBAL IMPACT LEDGER
         ===================================================================== */}
      <AgencyImpactSection />

      {/* =====================================================================
          4. THE TECHNOLOGY CURRENT
         ===================================================================== */}
      <OurExpertiseSection />

      {/* =====================================================================
          5. FROM VISION TO IMPACT — THE BWISE APPROACH SECTION
         ===================================================================== */}
      <BwiseApproachSection />

      {/* =====================================================================
          6. THE BWISE CLOSING SIGNATURE — THE BWISE INVITATION
         ===================================================================== */}
      <HomeClosingSection />
    </div>
  );
};
