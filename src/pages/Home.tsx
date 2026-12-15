import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Hero from "../components/Hero";
import { companyDetails } from "../data/servicesData";
import { 
  ArrowRight, Sparkles, Award, ShieldCheck, Cpu, 
  BookOpen, HeartPulse, HelpCircle 
} from "lucide-react";

export default function Home() {
  return (
    <div className="bg-bento-bg min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Strategic Hub Overview (Bento Gateway Grid) */}
      <section className="py-24 relative overflow-hidden border-t border-bento-border/40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-bento-lime/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-bento-lime/10 border border-bento-lime/20 px-4 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-bento-lime animate-pulse" />
              <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
                Interactive Gateway
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Explore Our Strategic Solutions
            </h2>
            <p className="text-neutral-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
              Navigate through our customized compliance frameworks, enterprise-level digital publication maps, 
              and sandbox compiler systems using the dedicated gateways below.
            </p>
            <div className="w-12 h-1 bg-bento-lime mx-auto rounded-full" />
          </div>

          {/* Gateways Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Card 1: Core Services (col-span-8) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-8 bg-bento-card border border-bento-border p-8 rounded-3xl flex flex-col justify-between card-hover-effect animate-glow-pulse relative group"
            >
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
                  DIVISION CATALOG
                </span>
                <h3 className="text-2xl font-display font-extrabold text-white tracking-tight">
                  Enterprise Services & Capabilities
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light max-w-2xl">
                  Discover our highly structured delivery systems. From accessibility PDF conversions 
                  to advanced data distribution (ADAEX) zoning and full-scale custom medical billing processes, we ensure absolute compliance with global digital guidelines.
                </p>

                {/* Micro-Features Row */}
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="bg-neutral-900/60 border border-bento-border/60 p-3.5 rounded-2xl">
                    <span className="block text-white font-bold text-xs">01 APDF</span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Accessibility PDF</span>
                  </div>
                  <div className="bg-neutral-900/60 border border-bento-border/60 p-3.5 rounded-2xl">
                    <span className="block text-white font-bold text-xs">02 ANDP</span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Data Zoning</span>
                  </div>
                  <div className="bg-neutral-900/60 border border-bento-border/60 p-3.5 rounded-2xl">
                    <span className="block text-white font-bold text-xs">04 EPUB</span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Digital Pub</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-bento-border/50 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-neutral-500 font-mono">
                  Standard Compliant with WCAG 2.1 & ADA Guidelines
                </span>
                <Link
                  to="/services"
                  className="w-full sm:w-auto px-5 py-2.5 bg-bento-lime hover:bg-white text-black rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm"
                >
                  <span>Browse Services Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Card 2: Interactive Simulator (col-span-4) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-4 bg-bento-card border border-bento-border p-8 rounded-3xl flex flex-col justify-between card-hover-effect animate-glow-pulse relative group"
            >
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold text-neutral-400 tracking-widest uppercase">
                  SANDBOX PORTAL
                </span>
                <h3 className="text-xl font-display font-extrabold text-white tracking-tight">
                  Compliance Simulator
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">
                  Input raw transcripts, trigger our compliance pipeline, and view real-time diagnostics on zoning structures.
                </p>

                {/* Interactive Graphic Representation */}
                <div className="h-24 bg-neutral-950 border border-bento-border rounded-2xl relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 opacity-10 cyber-grid" />
                  <div className="relative z-10 flex flex-col items-center">
                    <Cpu className="w-6 h-6 text-bento-lime animate-pulse mb-1" />
                    <span className="font-mono text-[9px] text-neutral-500">PIPELINE: ACTIVE</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/demo"
                  className="w-full px-4 py-2.5 bg-neutral-900 border border-bento-border hover:border-neutral-600 text-neutral-200 hover:text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Launch Sandbox</span>
                </Link>
              </div>
            </motion.div>

            {/* Card 3: Quality QA & Heritage (col-span-5) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="lg:col-span-5 bg-bento-card border border-bento-border p-8 rounded-3xl flex flex-col justify-between card-hover-effect animate-glow-pulse relative group"
            >
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold text-neutral-400 tracking-widest uppercase">
                  PHILOSOPHY & HISTORY
                </span>
                <h3 className="text-xl font-display font-extrabold text-white tracking-tight">
                  Our Legacy of Quality
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">
                  With over {companyDetails.experienceYears} years of trusted global partnership, our zero-defect policy guarantees compliant data processing workflows for fortune-level enterprises.
                </p>

                <div className="flex items-center space-x-3 bg-neutral-900/60 p-3 rounded-2xl border border-bento-border/50">
                  <div className="p-2 bg-bento-lime/10 border border-bento-lime/20 text-bento-lime rounded-xl shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">ISO 9001:2015 Standards</h5>
                    <p className="text-[10px] text-neutral-500 font-mono">Uncompromising Quality Controls</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/about"
                  className="w-full px-4 py-2.5 bg-neutral-900 border border-bento-border hover:border-neutral-600 text-neutral-200 hover:text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Read Corporate Profile</span>
                </Link>
              </div>
            </motion.div>

            {/* Card 4: Get in Touch (col-span-7) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-7 bg-bento-card border border-bento-border p-8 rounded-3xl flex flex-col justify-between card-hover-effect animate-glow-pulse relative group"
            >
              <div className="space-y-4">
                <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
                  GLOBAL OUTPOST
                </span>
                <h3 className="text-2xl font-display font-extrabold text-white tracking-tight">
                  Connect with Systems Experts
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light">
                  Ready to optimize your dataset or begin a custom layout format integration? 
                  Our Salem-based team coordinates custom pipeline schedules within 24 hours.
                </p>

                {/* Dynamic Contact lines */}
                <div className="flex flex-wrap gap-2.5">
                  <span className="text-[10px] font-mono text-neutral-300 bg-neutral-900 border border-bento-border px-3 py-1 rounded-full">
                    ✉ {companyDetails.contact.emails[0]}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 border border-bento-border px-3 py-1 rounded-full">
                    ✉ {companyDetails.contact.emails[1]}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 border border-bento-border px-3 py-1 rounded-full">
                    ☏ {companyDetails.contact.phones[0]}
                  </span>
                </div>
              </div>

              <div className="pt-8 border-t border-bento-border/50 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-neutral-500 font-mono">
                  Salem HQ • Tamil Nadu, India
                </span>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-5 py-2.5 bg-white text-black hover:bg-bento-lime rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm"
                >
                  <span>Submit Service Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>

          </div>

        </div>
      </section>
    </div>
  );
}
