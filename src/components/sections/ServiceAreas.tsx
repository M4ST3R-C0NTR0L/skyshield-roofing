"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function ServiceAreas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="service-areas" className="py-24 sm:py-32 bg-[#242438] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#1a1a2e]/50 to-transparent" />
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
            Coverage Area
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Areas We Serve
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg max-w-2xl mx-auto">
            Proudly serving Miami-Dade, Broward, and Palm Beach counties with expert roofing services.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#242438] border border-[#f5f0e8]/10">
              {/* Stylized Map Illustration */}
              <div className="w-full h-full flex items-center justify-center relative">
                <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Miami/Dade County outline approximation */}
                  <path
                    d="M50 200 Q100 150 150 160 T250 140 Q300 130 350 150 L380 200 Q360 250 300 260 T150 270 Q80 260 50 200"
                    fill="#242438"
                    stroke="#d4a574"
                    strokeWidth="2"
                    opacity="0.8"
                  />
                  {/* Broward County */}
                  <path
                    d="M300 120 Q340 100 380 110 L400 140 Q390 170 350 175 T300 160 Q280 140 300 120"
                    fill="#242438"
                    stroke="#c17f59"
                    strokeWidth="2"
                    opacity="0.8"
                  />
                  {/* Palm Beach approximation */}
                  <path
                    d="M350 60 Q390 50 420 70 L430 100 Q420 130 380 125 T350 100 Q340 80 350 60"
                    fill="#242438"
                    stroke="#d4a574"
                    strokeWidth="1.5"
                    opacity="0.6"
                  />
                  {/* City markers */}
                  <circle cx="180" cy="180" r="8" fill="#d4a574" />
                  <circle cx="350" cy="145" r="5" fill="#c17f59" />
                  <circle cx="400" cy="85" r="4" fill="#c17f59" opacity="0.7" />
                  {/* Labels */}
                  <text x="170" y="205" fill="#f5f0e8" fontSize="12" fontFamily="Space Grotesk" opacity="0.8">Miami</text>
                  <text x="330" y="165" fill="#f5f0e8" fontSize="10" fontFamily="Space Grotesk" opacity="0.7">Fort Lauderdale</text>
                  <text x="395" y="100" fill="#f5f0e8" fontSize="9" fontFamily="Space Grotesk" opacity="0.6">Boca Raton</text>
                </svg>
              </div>
            </div>

            {/* Map Badge */}
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-[#d4a574] to-[#c17f59] rounded-xl p-4 shadow-xl">
              <MapPin className="w-6 h-6 text-[#1a1a2e]" />
            </div>
          </motion.div>

          {/* Areas List */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {siteConfig.serviceAreas.map((area, i) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.03 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[#1a1a2e]/50 border border-[#f5f0e8]/5 hover:border-[#d4a574]/30 hover:bg-[#1a1a2e]/80 transition-all duration-300"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#d4a574] to-[#c17f59]" />
                  <span className="text-sm text-[#f5f0e8]/80 font-medium">{area}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 p-6 rounded-2xl bg-[#1a1a2e]/50 border border-[#d4a574]/20">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4a574]/20 to-[#c17f59]/20 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#d4a574]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#f5f0e8]/60">Need service?</p>
                    <p className="font-heading font-bold text-[#f5f0e8]">{siteConfig.company.phone}</p>
                  </div>
                </div>
                <p className="text-sm text-[#f5f0e8]/60 sm:ml-auto">
                  Not listed? Call us — we service all of South Florida.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
