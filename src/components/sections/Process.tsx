"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, FileText, Wrench, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

const stepIcons = [Search, FileText, Wrench, ShieldCheck];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#1a1a2e] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4a574]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c17f59]/5 rounded-full blur-3xl" />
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
            How It Works
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Our Process
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg max-w-2xl mx-auto">
            From initial inspection to final walkthrough, we make every step seamless.
          </p>
        </motion.div>

        {/* Steps */}
        <div ref={ref} className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#d4a574]/20 via-[#d4a574] to-[#d4a574]/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {siteConfig.process.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative"
                >
                  {/* Step Card */}
                  <div className="relative bg-[#242438]/50 backdrop-blur-sm rounded-2xl p-8 border border-[#f5f0e8]/5 hover:border-[#d4a574]/30 transition-all duration-300 group">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-8">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4a574] to-[#c17f59] flex items-center justify-center font-heading text-xl font-bold text-[#1a1a2e] shadow-lg shadow-[#d4a574]/30">
                        {step.step}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="mt-6 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-[#1a1a2e] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-[#d4a574]" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="font-heading text-2xl font-bold text-[#f5f0e8] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#f5f0e8]/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
