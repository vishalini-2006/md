import React from "react";
import AboutSection from "../components/AboutSection";
import QualityAndExperience from "../components/QualityAndExperience";

// Statically import the generated high-quality asset
import aboutBanner from "../assets/images/about_hero_banner.jpg";

export default function About() {
  return (
    <div className="bg-bento-bg min-h-screen pt-16">
      {/* Decorative Top Banner */}
      <div className="relative h-[280px] sm:h-[360px] w-full overflow-hidden border-b border-bento-border/50">
        <img
          src={aboutBanner}
          alt="Merydian Technology Banner"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-50"
        />
        {/* Gradients to blend into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-bento-bg/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bento-bg to-transparent" />
        
        {/* Banner content */}
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-3xl space-y-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-bento-lime uppercase bg-bento-lime/10 border border-bento-lime/20 px-3 py-1 rounded-full">
              GLOBAL ENTERPRISE PROFILE
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              About Merydian Data Solution
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
              Serving our global clients since 2015 with high-precision engineering services, certified digital publications, and secure information pipelines.
            </p>
          </div>
        </div>
      </div>

      {/* Dedicated About US Section */}
      <AboutSection />

      {/* Quality Commitment Section */}
      <QualityAndExperience />
    </div>
  );
}
