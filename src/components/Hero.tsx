import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, LayoutGrid } from "lucide-react";
import { companyDetails } from "../data/servicesData";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-bento-bg cyber-grid"
    >

      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-bento-lime/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-neutral-800/10 blur-[120px] pointer-events-none" />

      {/* Circuit lines */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none hidden lg:block">
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
          <path
            d="M 100,0 L 200,100 L 200,200 L 300,300 L 400,300"
            className="circuit-line"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <circle cx="200" cy="100" r="4" fill="#FFFFFF" />
          <circle cx="300" cy="300" r="4" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Animated Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-bento-card border border-bento-border px-4 py-1.5 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-bento-lime animate-ping" />
              <span className="text-[11px] font-mono font-medium tracking-widest uppercase text-neutral-300">
                {companyDetails.tagline}
              </span>
            </motion.div>

            {/* Glowing Big Title */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]"
              >
                Empowering Businesses <br />
                <span className="text-bento-lime">
                  Through Technology
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-neutral-400 text-base sm:text-lg max-w-2xl font-light leading-relaxed"
              >
                <span className="text-white font-medium">Merydian Data Solution</span> (in partnership with <span className="text-bento-lime font-mono">growtechnologies.in</span>) 
                delivers high-performance software systems, custom web applications, accredited <span className="text-bento-lime font-medium">Accessibility (APDF) formats</span>, and secure <span className="text-white font-medium">network zoning</span> to accelerate your global digital transition.
              </motion.p>
            </div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <Link
                to="/services"
                className="px-6 py-3 bg-bento-lime hover:bg-white text-black rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center space-x-2 group cursor-pointer shadow-md"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 bg-transparent border border-bento-border hover:border-neutral-400 text-neutral-200 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Contact Us</span>
              </Link>
            </motion.div>

            {/* Key badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-bento-border max-w-lg"
            >
              <div>
                <span className="block text-2xl sm:text-3xl font-display font-bold text-white">10+</span>
                <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">Years Exp</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-display font-bold text-white">100%</span>
                <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">Audited</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-display font-bold text-white">WCAG</span>
                <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">Compliant</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Right Visual Element - Elegant Professional Corporate Image */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[460px] aspect-[4/3] rounded-3xl bg-bento-card border border-bento-border overflow-hidden card-hover-effect animate-glow-pulse group"
            >
              <img
                src="https://merydiandatasolutions.com/assets/merydian_data_header.jpg"
                alt="Merydian Data Solutions - Corporate Infrastructure"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-all duration-700 ease-out select-none"
              />
              {/* Subtle tech grid over the image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5 pointer-events-none" />
              
              {/* Floating Professional Badge */}
              <div className="absolute bottom-5 left-5 right-5 flex justify-between items-center backdrop-blur-md bg-black/40 border border-neutral-800/85 px-4 py-3 rounded-2xl">
                <div>
                  <span className="text-[10px] block text-neutral-400 font-mono tracking-widest leading-none">MERYDIAN DATA</span>
                  <span className="text-xs font-bold text-white tracking-tight mt-1 block">Enterprise Compliance Engine</span>
                </div>
                <div className="text-[9px] px-2.5 py-1 rounded bg-white text-black font-extrabold uppercase tracking-wider font-mono">
                  ACTIVE
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
