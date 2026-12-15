import React from "react";
import { motion } from "motion/react";
import { CheckCircle, ShieldCheck, Star, Users, Lightbulb, HeartHandshake, Zap, Award } from "lucide-react";
import { whyChooseUs, commitments } from "../data/servicesData";

export default function QualityAndExperience() {
  return (
    <section id="quality" className="py-24 bg-bento-bg relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-bento-lime/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section 1: Why Choose Us */}
        <div className="mb-24">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-bento-lime/10 border border-bento-lime/20 px-4 py-1 rounded-full">
              <Zap className="w-3.5 h-3.5 text-bento-lime" />
              <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
                The Grow Advantage
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Why Global Enterprises Choose Us
            </h2>
            <div className="w-12 h-1 bg-bento-lime mx-auto rounded-full" />
          </div>

          {/* Why Choose Us Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => {
              // Custom icons for why choose us
              const icons = [Award, Users, Lightbulb, HeartHandshake];
              const IconComponent = icons[index] || Star;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-bento-card border border-bento-border p-6 rounded-3xl hover:border-bento-lime/30 transition-all duration-300 relative group flex flex-col justify-between glow-subtle"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-neutral-900 text-bento-lime group-hover:bg-bento-lime/10 transition-colors duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-neutral-500">
                        {item.stat}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-display font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Commitment to Quality */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-bento-lime/10 border border-bento-lime/20 px-4 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-bento-lime" />
              <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
                Zero-Defect Philosophy
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
              Our Uncompromising Commitment to Quality
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              We understand that digital accessibility and automated zoning demand absolute precision. 
              A single untagged element or exposed route can violate WCAG laws or network protocols. 
              That is why our quality framework is deeply woven into our delivery pipeline.
            </p>
            
            {/* Custom quality badge illustration */}
            <div className="p-4 rounded-2xl bg-bento-card border border-bento-border flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-neutral-900 border border-bento-border flex items-center justify-center text-bento-lime shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">WCAG / HIPAA Audited</h4>
                <p className="text-[11px] text-neutral-400">Strict end-to-end data processing compliance standards.</p>
              </div>
            </div>
          </div>

          {/* Right Column Accordion/Grid */}
          <div className="lg:col-span-7 space-y-4">
            {commitments.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-bento-card border border-bento-border rounded-2xl p-5 hover:border-neutral-700 transition-all duration-200"
              >
                <div className="flex items-start space-x-3.5">
                  <CheckCircle className="w-5 h-5 text-bento-lime shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
