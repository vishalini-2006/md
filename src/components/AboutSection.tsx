import React from "react";
import { motion } from "motion/react";
import { Eye, Target, Sparkles, Shield, Award, CheckCircle } from "lucide-react";
import { companyDetails } from "../data/servicesData";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-bento-bg relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-bento-lime/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-bento-lime/10 border border-bento-lime/20 px-4 py-1 rounded-full">
            <Award className="w-3.5 h-3.5 text-bento-lime" />
            <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
              Who We Are
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Delivering Innovation & Quality Solutions
          </h2>
          <div className="w-12 h-1 bg-bento-lime mx-auto rounded-full" />
        </div>

        {/* Core Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: About Us Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-bento-card border border-bento-border p-8 rounded-3xl flex flex-col justify-between relative card-hover-effect cursor-pointer"
          >
            <div className="space-y-6">
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-3 uppercase tracking-wider">
                <span className="text-bento-lime">About Us</span>
              </h3>
              
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                {companyDetails.aboutUs}
              </p>

              <p className="text-neutral-400 text-sm leading-relaxed font-light">
                With a robust history of assisting global enterprises, we bridge the gap between 
                complex legacy structures and modern, WCAG-compliant digital publishing. Our 
                deep expertise in document zoning, non-linear video architectures, and medical 
                processes helps brands save costs while enhancing usability.
              </p>
            </div>

            {/* Live Bullet Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 mt-8 border-t border-bento-border/80">
              <div className="flex items-start space-x-2.5">
                <CheckCircle className="w-5 h-5 text-bento-lime shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">IT & ES Certified</h4>
                  <p className="text-xs text-neutral-400">10+ years delivery standard</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle className="w-5 h-5 text-bento-lime shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Full Digitalization</h4>
                  <p className="text-xs text-neutral-400">Advanced paper-to-digital workflows</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Vision & Mission (Stack) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-bento-card border border-bento-border p-8 rounded-3xl flex-1 relative group card-hover-effect cursor-pointer"
            >
              <div className="absolute top-6 right-6 p-2 rounded-lg bg-neutral-900 border border-bento-border text-bento-lime">
                <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-4 pr-10">
                <h4 className="text-sm font-display font-extrabold text-white tracking-widest uppercase">
                  Our Vision
                </h4>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  {companyDetails.vision}
                </p>
                <div className="text-[10px] font-mono text-bento-lime/80 flex items-center gap-2">
                  <span>Innovate</span> • <span>Integrate</span> • <span>Elevate</span>
                </div>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-bento-card border border-bento-border p-8 rounded-3xl flex-1 relative group card-hover-effect cursor-pointer"
            >
              <div className="absolute top-6 right-6 p-2 rounded-lg bg-neutral-900 border border-bento-border text-bento-lime">
                <Target className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-4 pr-10">
                <h4 className="text-sm font-display font-extrabold text-white tracking-widest uppercase">
                  Our Mission
                </h4>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  {companyDetails.mission}
                </p>
                <div className="text-[10px] font-mono text-bento-lime/80 flex items-center gap-2">
                  <span>Scalable</span> • <span>Efficient</span> • <span>Customer-focused</span>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
