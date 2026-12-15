import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapPin, Phone, Mail, Globe, Send, CheckCircle2, 
  HelpCircle, ChevronRight, Navigation2, ArrowRight
} from "lucide-react";
import { companyDetails } from "../data/servicesData";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "apdf",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone is required";
    } else if (!/^[0-9+() \-]{8,20}$/.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "apdf",
        message: ""
      });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-bento-bg relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bento-lime/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-bento-lime/10 border border-bento-lime/20 px-4 py-1 rounded-full">
            <Mail className="w-3.5 h-3.5 text-bento-lime" />
            <span className="text-[10px] font-mono font-bold text-bento-lime tracking-widest uppercase">
              Get In Touch
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Connect with Our Systems Experts
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Have a project or standard formatting requirement? Fill out the brief query card below 
            and our team will analyze your dataset requirements within 24 hours.
          </p>
          <div className="w-12 h-1 bg-bento-lime mx-auto rounded-full" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Info & Mock Maps */}
          <div className="lg:col-span-5 space-y-6">
            
            <h3 className="text-xl font-display font-bold text-white tracking-tight">
              Corporate Contacts
            </h3>

            {/* Address Card */}
            <a 
              href={companyDetails.contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bento-card border border-bento-border p-5 rounded-3xl flex items-start space-x-4 glow-subtle hover:border-bento-lime/40 transition-colors duration-300 group cursor-pointer"
            >
              <div className="p-3 bg-neutral-900 border border-bento-border rounded-xl text-bento-lime shrink-0 group-hover:scale-105 transition-transform">
                <MapPin className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                    Address
                  </h4>
                  <span className="text-[9px] font-mono text-bento-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    (Click to view map)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-light group-hover:text-white transition-colors">
                  {companyDetails.contact.address}
                </p>
              </div>
            </a>

            {/* Phone Card */}
            <div className="bg-bento-card border border-bento-border p-5 rounded-3xl flex items-start space-x-4 glow-subtle">
              <div className="p-3 bg-neutral-900 border border-bento-border rounded-xl text-bento-lime shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                  Phone Numbers
                </h4>
                <div className="space-y-0.5">
                  {companyDetails.contact.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="block text-xs sm:text-sm text-neutral-200 hover:text-bento-lime transition-colors font-light"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-bento-card border border-bento-border p-5 rounded-3xl flex items-start space-x-4 glow-subtle">
              <div className="p-3 bg-neutral-900 border border-bento-border rounded-xl text-bento-lime shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                  E-Mail Address
                </h4>
                {companyDetails.contact.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block text-xs sm:text-sm text-neutral-200 hover:text-bento-lime transition-colors font-light break-all"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            {/* Website Card */}
            <div className="bg-bento-card border border-bento-border p-5 rounded-3xl flex items-start space-x-4 glow-subtle">
              <div className="p-3 bg-neutral-900 border border-bento-border rounded-xl text-bento-lime shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                  Official Website
                </h4>
                <a
                  href={`https://${companyDetails.contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs sm:text-sm text-neutral-200 hover:text-bento-lime transition-colors font-light"
                >
                  {companyDetails.contact.website}
                </a>
              </div>
            </div>



          </div>

          {/* Right Column: Complete Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-bento-card border border-bento-border p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl glow-subtle">
              
              <div className="space-y-2 mb-6">
                <h3 className="text-xl font-display font-extrabold text-white">
                  Send a Service Query
                </h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Provide your technical requirements below. We will assign a corresponding domain supervisor.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Row 1: Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block font-bold">
                    Full Name
                  </label>
                  <input
                    disabled={isSubmitting || submitSuccess}
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full bg-neutral-950 border ${
                      errors.name ? "border-red-500" : "border-bento-border hover:border-neutral-800"
                    } text-neutral-200 text-xs sm:text-sm rounded-2xl p-3.5 transition-colors focus:border-bento-lime/60 focus:outline-none`}
                    placeholder="E.g. Dr. Arthur Dent"
                  />
                  {errors.name && <span className="text-[10px] text-red-400 font-mono block">{errors.name}</span>}
                </div>

                {/* Row 2: Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block font-bold">
                      Email Address
                    </label>
                    <input
                      disabled={isSubmitting || submitSuccess}
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full bg-neutral-950 border ${
                        errors.email ? "border-red-500" : "border-bento-border hover:border-neutral-800"
                      } text-neutral-200 text-xs sm:text-sm rounded-2xl p-3.5 transition-colors focus:border-bento-lime/60 focus:outline-none`}
                      placeholder="name@company.com"
                    />
                    {errors.email && <span className="text-[10px] text-red-400 font-mono block">{errors.email}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block font-bold">
                      Phone Number
                    </label>
                    <input
                      disabled={isSubmitting || submitSuccess}
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full bg-neutral-950 border ${
                        errors.phone ? "border-red-500" : "border-bento-border hover:border-neutral-800"
                      } text-neutral-200 text-xs sm:text-sm rounded-2xl p-3.5 transition-colors focus:border-bento-lime/60 focus:outline-none`}
                      placeholder="e.g. +91 98765 43210"
                    />
                    {errors.phone && <span className="text-[10px] text-red-400 font-mono block">{errors.phone}</span>}
                  </div>
                </div>

                {/* Row 3: Service Selector Dropdown */}
                <div className="space-y-1">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block font-bold">
                    Required Service Division
                  </label>
                  <select
                    disabled={isSubmitting || submitSuccess}
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-neutral-950 border border-bento-border hover:border-neutral-800 text-neutral-300 text-xs sm:text-sm rounded-2xl p-3.5 transition-colors focus:border-bento-lime/60 focus:outline-none cursor-pointer"
                  >
                    <option value="apdf">APDF (Accessibility PDF Conversion)</option>
                    <option value="zoning">ANDP / COG / ADAEX Zoning Systems</option>
                    <option value="epub">E-Pub, XML, HTML publishing solutions</option>
                    <option value="voice">Voice & Semi-Voice Operations Desk</option>
                    <option value="medical-coding">Medical Coding (ICD-10/CPT standards)</option>
                    <option value="medical-billing">Medical Billing & Claims Support</option>
                    <option value="software">Custom ERP / CRM / Mobile Software Build</option>
                  </select>
                </div>

                {/* Row 4: Message */}
                <div className="space-y-1">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block font-bold">
                    Project Specifications / Description
                  </label>
                  <textarea
                    disabled={isSubmitting || submitSuccess}
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full bg-neutral-950 border ${
                      errors.message ? "border-red-500" : "border-bento-border hover:border-neutral-800"
                    } text-neutral-200 text-xs sm:text-sm rounded-2xl p-3.5 transition-colors focus:border-bento-lime/60 focus:outline-none resize-none`}
                    placeholder="Describe your current file volume or software stack constraints..."
                  />
                  {errors.message && <span className="text-[10px] text-red-400 font-mono block">{errors.message}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className="w-full py-4 px-6 bg-bento-lime hover:bg-white text-black rounded-full text-sm font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-sm cursor-pointer transition-all disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2" />
                      <span>Transmitting Query...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Service Query</span>
                    </>
                  )}
                </button>

              </form>

              {/* Success overlay state */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-bento-card p-8 flex flex-col justify-center items-center text-center z-30"
                  >
                    <div className="p-4 rounded-full bg-bento-lime/10 border border-bento-lime/30 text-bento-lime mb-4 animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h4 className="text-xl font-display font-extrabold text-white">
                      Query Transmitted Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-300 max-w-sm mt-2 leading-relaxed font-light">
                      Thank you for contacting Merydian Data Solution. Our Salem-based division supervisor will email you shortly.
                    </p>
                    
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="mt-6 px-5 py-2.5 text-xs font-mono font-bold text-black bg-bento-lime hover:bg-white rounded-full transition-colors uppercase tracking-wider"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
