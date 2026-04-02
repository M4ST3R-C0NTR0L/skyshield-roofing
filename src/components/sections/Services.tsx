"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Home, Building2, CloudLightning, Search, AlertTriangle, Waves, LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  CloudLightning,
  Search,
  AlertTriangle,
  Waves,
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#1a1a2e] relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #d4a574/5 0%, transparent 50%),
                             radial-gradient(circle at 80% 50%, #c17f59/5 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#d4a574] font-medium uppercase tracking-[0.2em] text-sm mb-4 block">
            What We Do
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Our Services
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg max-w-2xl mx-auto">
            Comprehensive roofing solutions for residential and commercial properties across South Florida.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || Home;
            const isLarge = i === 0 || i === 4;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`group relative rounded-2xl overflow-hidden ${
                  isLarge ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""
                }`}
              >
                {/* Card Background */}
                <div className={`absolute inset-0 bg-gradient-to-br from-[#242438] to-[#1a1a2e] ${
                  isLarge ? "min-h-[400px]" : "min-h-[280px]"
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4a574]/0 to-[#c17f59]/0 group-hover:from-[#d4a574]/10 group-hover:to-[#c17f59]/10 transition-all duration-500" />
                  <div className="absolute inset-0 border border-[#f5f0e8]/5 group-hover:border-[#d4a574]/30 rounded-2xl transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className={`relative p-6 sm:p-8 ${isLarge ? "flex flex-col h-full" : ""}`}>
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4a574]/20 to-[#c17f59]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-[#d4a574]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#f5f0e8] mb-3 group-hover:text-[#d4a574] transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#f5f0e8]/60 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover Arrow */}
                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-2 text-[#d4a574] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn more
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
