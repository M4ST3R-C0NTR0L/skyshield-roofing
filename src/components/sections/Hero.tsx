"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Shield, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1632759145351-1d592919f522?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/90 via-[#1a1a2e]/70 to-[#1a1a2e]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/80 via-transparent to-[#1a1a2e]/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#d4a574]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#c17f59]/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#242438]/80 backdrop-blur-sm border border-[#d4a574]/30 mb-8"
          >
            <Shield className="w-4 h-4 text-[#d4a574]" />
            <span className="text-sm text-[#f5f0e8]/90 font-medium">
              Licensed & Insured | 25+ Years Experience
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#f5f0e8] mb-6 leading-[1.05] tracking-tight"
          >
            Protection{" "}
            <span className="relative">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#d4a574] to-[#c17f59]">
                Above.
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-[#d4a574]/30"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 10C50 2 150 2 198 10"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            Excellence{" "}
            <span className="relative">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#d4a574] to-[#c17f59]">
                Below.
              </span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#f5f0e8]/70 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Miami&apos;s premier roofing contractor. From emergency repairs to complete
            roof replacements, we deliver craftsmanship that stands the test of time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto bg-gradient-to-r from-[#d4a574] to-[#c17f59] text-[#1a1a2e] font-bold text-lg min-h-[56px] px-8 rounded-xl hover:shadow-2xl hover:shadow-[#d4a574]/30 transition-all duration-300 group"
            >
              Get Free Estimate
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => scrollToSection("services")}
              variant="outline"
              className="w-full sm:w-auto border-2 border-[#f5f0e8]/30 text-[#f5f0e8] font-semibold text-lg min-h-[56px] px-8 rounded-xl hover:bg-[#f5f0e8]/10 hover:border-[#f5f0e8]/50 transition-all duration-300"
            >
              Our Services
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
          >
            {[
              { icon: Award, label: "Lifetime Warranty" },
              { icon: Clock, label: "24/7 Service" },
              { icon: Shield, label: "Licensed & Insured" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#242438]/40 backdrop-blur-sm border border-[#f5f0e8]/5"
              >
                <item.icon className="w-6 h-6 text-[#d4a574]" />
                <span className="text-xs sm:text-sm text-[#f5f0e8]/80 font-medium text-center">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-[#f5f0e8]/30 flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-3 rounded-full bg-[#d4a574]" />
        </motion.div>
      </motion.div>

      {/* Phone Number (Fixed on Mobile) */}
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        href={`tel:${siteConfig.company.phone}`}
        className="lg:hidden fixed bottom-4 right-4 z-40 w-14 h-14 bg-gradient-to-r from-[#d4a574] to-[#c17f59] rounded-full flex items-center justify-center shadow-lg shadow-[#d4a574]/30"
      >
        <Phone className="w-6 h-6 text-[#1a1a2e]" />
      </motion.a>
    </section>
  );
}
