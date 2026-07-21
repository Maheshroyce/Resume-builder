import React from "react";
import "./CompanyLogos.css";

import googleLogo from "../assets/landing-google.png";
import infosysLogo from "../assets/landing-infosys.png";
import microsoftLogo from "../assets/landing-microsoft.png";
import hclLogo from "../assets/landing-hcl.png";
import tcsLogo from "../assets/landing-tcs.png";

const CompanyLogos = () => {
  const logos = [googleLogo, infosysLogo, microsoftLogo, hclLogo, tcsLogo];

  return (
    <section className="trusted-section">
      <p className="trusted-heading">
        TRUSTED BY PROFESSIONALS & RECRUITERS FROM TOP COMPANIES
      </p>

      <div className="logo-container">
        {logos.map((logo, index) => (
          <img 
            key={index} 
            src={logo} 
            alt={`Trusted Company ${index + 1}`} 
            className="company-logo" 
          />
        ))}
      </div>
    </section>
  );
};

export default CompanyLogos;