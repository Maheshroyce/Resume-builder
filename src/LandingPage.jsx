import React from "react";
import "./LandingPage.css";

import CompanyLogos from "./Components-landing/CompanyLogos";
import FeaturesSection from "./Components-landing/FeatureSection";

const LandingPage = () => {
  return (
    <div className="middle-section-preview">
      <CompanyLogos />
      <FeaturesSection />
    </div>
  );
};

export default LandingPage;