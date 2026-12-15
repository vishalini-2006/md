import React from "react";
import { Link } from "react-router-dom";
import { companyDetails } from "../data/servicesData";
// import Logo from "./Logo";
import logo from "../assets/images/logo.png";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bento-bg border-t border-bento-border py-12 relative overflow-hidden">
      {/* Decorative ambient dot */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-20 bg-bento-lime/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-bento-border">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4 text-center md:text-left flex flex-col items-center md:items-start justify-between">
            <div className="space-y-3 w-full flex flex-col items-center md:items-start">
              <div className="flex items-center justify-center md:justify-start">
                {/* <Logo variant="full" /> */}
              {/* </div><div className="flex items-center justify-center md:justify-start"> */}
  <img
    src={logo}
    alt="Merydian Data Solutions"
    className="h-12 w-auto object-contain"
  />
</div>
              <p className="text-xs text-neutral-400 font-light max-w-sm leading-relaxed">
                {companyDetails.slogan} • {companyDetails.division}
              </p>
            </div>
            <div className="flex justify-center md:justify-start items-center space-x-4 text-[9px] font-mono font-bold tracking-widest text-neutral-500 pt-3 md:pt-0">
              <span className="hover:text-bento-lime transition-colors">INNOVATE</span>
              <span>|</span>
              <span className="hover:text-bento-lime transition-colors">INTEGRATE</span>
              <span>|</span>
              <span className="hover:text-bento-lime transition-colors">ELEVATE</span>
            </div>
          </div>

          {/* Column 2: Contact Us */}
          <div className="space-y-3.5 text-xs text-neutral-400 md:px-4 border-t border-b md:border-t-0 md:border-b-0 py-6 md:py-0 border-bento-border/50">
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase text-center md:text-left">
              Contact Us
            </h4>
            <ul className="space-y-3 font-light">
              <li className="flex items-start justify-center md:justify-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-bento-lime mt-0.5 shrink-0 animate-pulse" />
                <a 
                  href={companyDetails.contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bento-lime transition-colors leading-relaxed text-[11px] text-neutral-300"
                >
                  {companyDetails.contact.address}
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-3.5 h-3.5 text-bento-lime shrink-0" />
                <span className="font-mono text-[11px] text-neutral-300">
                  {companyDetails.contact.phones.join(" / ")}
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Mail className="w-3.5 h-3.5 text-bento-lime shrink-0" />
                <a 
                  href={`mailto:${companyDetails.contact.emails[0]}`} 
                  className="hover:text-bento-lime transition-colors font-mono text-[11px] text-neutral-300"
                >
                  {companyDetails.contact.emails[0]}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="flex flex-col items-center md:items-end justify-start text-center md:text-right">
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase">
                Quick Navigation
              </h4>
              <div className="flex flex-col space-y-2 text-xs font-mono text-neutral-400">
                <Link
                  to="/"
                  className="hover:text-bento-lime transition-colors cursor-pointer"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  className="hover:text-bento-lime transition-colors cursor-pointer"
                >
                  About
                </Link>
                <Link
                  to="/services"
                  className="hover:text-bento-lime transition-colors cursor-pointer"
                >
                  Services
                </Link>
                <Link
                  to="/contact"
                  className="hover:text-bento-lime transition-colors cursor-pointer"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 text-xs text-neutral-500 font-mono">
          
          {/* Website Link */}
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-bento-lime" />
            <a 
              href={`https://${companyDetails.contact.website}`} 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-white transition-colors"
            >
              {companyDetails.contact.website}
            </a>
          </div>

          {/* Copyright details */}
          <div className="text-center sm:text-right font-light text-[11px]">
            &copy; {currentYear} Merydian Data Solution. All rights reserved.
          </div>

        </div>

      </div>
    </footer>
  );
}

