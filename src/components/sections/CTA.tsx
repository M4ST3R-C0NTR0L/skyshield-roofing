"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#1a1a2e] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4a574]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-t from-[#c17f59]/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#d4a574] font-medium uppercase tracking-[0.2em] text-sm mb-4 block">
            Get Started
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Ready to Protect<br />Your Home?
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg max-w-2xl mx-auto">
            Get your free estimate today. No obligation, no pressure — just honest advice from roofing experts.
          </p>
        </motion.div>

        {/* CTA Grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-[#242438]/50 backdrop-blur-sm rounded-3xl p-8 border border-[#f5f0e8]/5"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#d4a574] to-[#c17f59] flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-[#1a1a2e]" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#f5f0e8] mb-4">
                  Thank You!
                </h3>
                <p className="text-[#f5f0e8]/60">
                  We&apos;ve received your request and will contact you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#f5f0e8]/80 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/50 border border-[#f5f0e8]/10 text-[#f5f0e8] placeholder-[#f5f0e8]/30 focus:outline-none focus:border-[#d4a574]/50 transition-colors min-h-[48px]"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#f5f0e8]/80 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/50 border border-[#f5f0e8]/10 text-[#f5f0e8] placeholder-[#f5f0e8]/30 focus:outline-none focus:border-[#d4a574]/50 transition-colors min-h-[48px]"
                      placeholder="(305) 555-1234"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#f5f0e8]/80 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/50 border border-[#f5f0e8]/10 text-[#f5f0e8] placeholder-[#f5f0e8]/30 focus:outline-none focus:border-[#d4a574]/50 transition-colors min-h-[48px]"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#f5f0e8]/80 mb-2">
                    Service Needed
                  </label>
                  <select
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/50 border border-[#f5f0e8]/10 text-[#f5f0e8] focus:outline-none focus:border-[#d4a574]/50 transition-colors min-h-[48px]"
                  >
                    <option value="" className="bg-[#1a1a2e]">Select a service</option>
                    <option value="residential" className="bg-[#1a1a2e]">Residential Roofing</option>
                    <option value="commercial" className="bg-[#1a1a2e]">Commercial Roofing</option>
                    <option value="storm" className="bg-[#1a1a2e]">Storm Damage Repair</option>
                    <option value="inspection" className="bg-[#1a1a2e]">Roof Inspection</option>
                    <option value="emergency" className="bg-[#1a1a2e]">Emergency Service</option>
                    <option value="gutter" className="bg-[#1a1a2e]">Gutter Installation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#f5f0e8]/80 mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/50 border border-[#f5f0e8]/10 text-[#f5f0e8] placeholder-[#f5f0e8]/30 focus:outline-none focus:border-[#d4a574]/50 transition-colors resize-none"
                    placeholder="Describe your roofing needs..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#d4a574] to-[#c17f59] text-[#1a1a2e] font-bold text-lg min-h-[56px] rounded-xl hover:shadow-2xl hover:shadow-[#d4a574]/30 transition-all duration-300 group"
                >
                  Get Free Estimate
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-center text-sm text-[#f5f0e8]/40">
                  Or call us directly at {siteConfig.company.phone}
                </p>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            {[
              {
                icon: Phone,
                label: "24/7 Emergency Line",
                value: siteConfig.company.phone,
                href: `tel:${siteConfig.company.phone}`,
              },
              {
                icon: Mail,
                label: "Email Us",
                value: siteConfig.company.email,
                href: `mailto:${siteConfig.company.email}`,
              },
              {
                icon: MapPin,
                label: "Service Area",
                value: "Miami-Dade, Broward & Palm Beach Counties",
                href: null,
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-5 p-6 rounded-2xl bg-[#242438]/50 border border-[#f5f0e8]/5 hover:border-[#d4a574]/30 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4a574]/20 to-[#c17f59]/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-[#d4a574]" />
                </div>
                <div>
                  <p className="text-sm text-[#f5f0e8]/60 mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-heading font-bold text-[#f5f0e8] hover:text-[#d4a574] transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-heading font-bold text-[#f5f0e8]">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* License Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-[#d4a574]/10 to-[#c17f59]/10 border border-[#d4a574]/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-[#d4a574]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-heading font-bold text-[#f5f0e8]">Licensed & Insured</span>
              </div>
              <p className="text-sm text-[#f5f0e8]/60">
                Florida State License #{siteConfig.company.license}
              </p>
              <p className="text-sm text-[#f5f0e8]/60 mt-1">
                We carry comprehensive general liability and workers&apos; compensation insurance.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
