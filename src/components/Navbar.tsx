import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Code, Terminal, Sparkles } from "lucide-react";
import { companyDetails } from "../data/servicesData";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || location.pathname !== "/"
          ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-bento-border/80 py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="w-full px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between">
          {/* Logo */}
<Link
  to="/"
  onClick={() => setIsOpen(false)}
  className="flex items-center cursor-pointer group"
>
  <img
    src={logo}
    alt="Merydian Data Solutions"
    className="h-12 w-auto object-contain"
  />
</Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-xs uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer ${
                isActive("/") ? "text-bento-lime" : "text-neutral-400 hover:text-bento-lime"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-xs uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer ${
                isActive("/about") ? "text-bento-lime" : "text-neutral-400 hover:text-bento-lime"
              }`}
            >
              About
            </Link>
            <Link
              to="/services"
              className={`text-xs uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer ${
                isActive("/services") ? "text-bento-lime" : "text-neutral-400 hover:text-bento-lime"
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 text-xs font-bold bg-white text-black rounded-full uppercase tracking-wider hover:bg-bento-lime transition-all duration-200 cursor-pointer shadow-sm"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-bento-card transition-colors duration-200 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bento-card border-b border-bento-border px-4 pt-4 pb-6 space-y-3 shadow-2xl animate-fade-in">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all ${
              isActive("/") ? "text-bento-lime bg-neutral-900" : "text-neutral-300 hover:text-bento-lime hover:bg-neutral-900"
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all ${
              isActive("/about") ? "text-bento-lime bg-neutral-900" : "text-neutral-300 hover:text-bento-lime hover:bg-neutral-900"
            }`}
          >
            About Us
          </Link>
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all ${
              isActive("/services") ? "text-bento-lime bg-neutral-900" : "text-neutral-300 hover:text-bento-lime hover:bg-neutral-900"
            }`}
          >
            Services
          </Link>
          <div className="pt-2">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-full text-xs font-bold text-black bg-white hover:bg-bento-lime uppercase tracking-wider transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

