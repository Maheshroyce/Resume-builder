import React from "react";
import "./FeatureSection.css"; 

import builderIcon from "../assets/landing-AIresumebuilder.png";
import screeningIcon from "../assets/landing-AIscreening.png";
import matchingIcon from "../assets/landing-smartmatching.png";
import analyticsIcon from "../assets/landing-analytics.png";
import atsIcon from "../assets/landing-ats.png";
import secureIcon from "../assets/landing-secure.png";

const FeaturesSection = () => {
  const features = [
    {
      title: "AI Resume Builder",
      description: "Build a professional resume with AI suggestions and industry-specific templates.",
      icon: builderIcon,
      className: "icon-purple",
      alt: "AI Resume Builder",
    },
    {
      title: "AI Screening",
      description: "Automated resume screening to find the best candidates faster and smarter.",
      icon: screeningIcon,
      className: "icon-cyan",
      alt: "AI Screening",
    },
    {
      title: "Smart Matching",
      description: "Match resumes with job descriptions using advanced AI algorithms.",
      icon: matchingIcon,
      className: "icon-blue",
      alt: "Smart Matching",
    },
    {
      title: "Analytics Dashboard",
      description: "Get insights on applications, shortlists, and hiring analytics.",
      icon: analyticsIcon,
      className: "icon-orange",
      alt: "Analytics Dashboard",
    },
    {
      title: "ATS Optimization",
      description: "Resumes are optimized to pass ATS and reach human recruiters.",
      icon: atsIcon,
      className: "icon-ats",
      alt: "ATS Optimization",
    },
    {
      title: "Secure & Confidential",
      description: "We prioritize your data security and ensure complete privacy.",
      icon: secureIcon,
      className: "icon-indigo",
      alt: "Secure & Confidential",
    },
  ];

  return (
    <section className="features-section">
      <h2 className="features-title">
        Powerful Features for Everyone
      </h2>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="icon-wrapper">
              <div className={`feature-icon ${feature.className}`}>
                <img src={feature.icon} alt={feature.alt} />
              </div>
            </div>

            <h4>{feature.title}</h4>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;