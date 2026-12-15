import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Eye, Binary, PhoneCall, BookOpen, HeartPulse, Activity, Code,
  FileText, Network, MapPin, Scissors, Film, ShieldAlert, Cpu, 
  Headphones, Codepen, ClipboardCheck, DollarSign, Laptop, 
  Building2, Smartphone, Check, HelpCircle
} from "lucide-react";
import { serviceCategories } from "../data/servicesData";

// Icon mapping dictionary
const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  // Category Icons
  Eye,
  Binary,
  PhoneCall,
  BookOpen,
  HeartPulse,
  Activity,
  Code,
  // Service Icons
  FileText,
  Network,
  MapPin,
  Scissors,
  Film,
  ShieldAlert,
  Cpu,
  Headphones,
  Codepen,
  ClipboardCheck,
  DollarSign,
  Laptop,
  Building2,
  Smartphone
};

function renderIcon(iconName: string, className: string = "w-5 h-5") {
  const IconComponent = iconMap[iconName] || HelpCircle;
  return <IconComponent className={className} />;
}

export default function ServiceHub() {
  const [activeTab, setActiveTab] = useState<string>(serviceCategories[0].id);

  const selectedCategory = serviceCategories.find((cat) => cat.id === activeTab) || serviceCategories[0];

  return (
    <section id="services" className="py-24 bg-bento-bg relative overflow-hidden">
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-bento-lime/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-bento-lime/10 border border-bento-lime/20 px-4 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-bento-lime" />
            <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
              Core Capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Our Enterprise Services Catalog
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Merydian Data Solution operates across multiple high-performance verticals. Browse our 
            specialized divisions below to see how we deliver precision outcomes.
          </p>
          <div className="w-12 h-1 bg-bento-lime mx-auto rounded-full" />
        </div>

        {/* Dynamic Navigation Tabs (Horizontal scrollable on mobile) */}
        <div className="mb-12 border-b border-bento-border/80 pb-2 overflow-x-auto scrollbar-none flex justify-start lg:justify-center items-center space-x-2">
          <div className="flex space-x-1 p-1 bg-bento-card rounded-full border border-bento-border min-w-max">
            {serviceCategories.map((cat) => {
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-bento-lime text-black shadow-sm"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  {renderIcon(cat.icon, "w-3.5 h-3.5")}
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Category Content */}
        <div className="space-y-10">
          
          {/* Category Description Banner */}
          <div className="bg-bento-card border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 glow-subtle">
            <div className="space-y-2 max-w-3xl">
              <span className="text-[10px] font-mono text-bento-lime tracking-widest uppercase font-bold">
                Active Division
              </span>
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-3 uppercase">
                {renderIcon(selectedCategory.icon, "w-5 h-5 text-bento-lime")}
                {selectedCategory.title}
              </h3>
              <p className="text-neutral-300 text-sm font-light leading-relaxed">
                {selectedCategory.description}
              </p>
            </div>
            
            <div className="shrink-0 font-mono text-[10px] text-neutral-400 border border-bento-border rounded-lg px-3 py-1.5 bg-neutral-900">
              Total Modules: {selectedCategory.services.length}
            </div>
          </div>

          {/* Sub-Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {selectedCategory.services.map((service, index) => (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group bg-bento-card border border-bento-border p-6 rounded-3xl flex flex-col justify-between card-hover-effect cursor-pointer"
                >
                  {/* Top segment with Code Tag and Icon */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[9px] font-bold px-2.5 py-1 rounded bg-neutral-900 border border-bento-border text-bento-lime uppercase tracking-wider">
                        CODE {service.code || "N/A"}
                      </span>
                      <div className="p-2.5 rounded-lg bg-neutral-900 text-bento-lime group-hover:text-white border border-transparent group-hover:border-bento-border transition-all duration-300">
                        {renderIcon(service.icon, "w-4 h-4")}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-display font-bold text-white leading-snug">
                        {service.title}
                      </h4>
                      {service.subtitle && (
                        <span className="text-[10px] text-neutral-400 block font-mono">
                          {service.subtitle}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Divider line */}
                  <div className="border-t border-bento-border/60 my-5" />

                  {/* Detailed features bullet list */}
                  <ul className="space-y-2.5">
                    {service.points.map((point, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-bento-lime shrink-0 mt-0.5" />
                        <span className="font-light leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
