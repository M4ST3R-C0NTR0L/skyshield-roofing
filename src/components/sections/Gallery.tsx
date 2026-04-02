"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Camera, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("all");

  const categories = ["all", ...new Set(siteConfig.gallery.map((item) => item.category))];

  const filteredGallery =
    activeTab === "all"
      ? siteConfig.gallery
      : siteConfig.gallery.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#1a1a2e] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#242438]/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#d4a574] font-medium uppercase tracking-[0.2em] text-sm mb-4 block">
            Our Work
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Project Gallery
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg max-w-2xl mx-auto">
            Browse our portfolio of completed projects across South Florida.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 min-h-[44px] ${
                activeTab === cat
                  ? "bg-gradient-to-r from-[#d4a574] to-[#c17f59] text-[#1a1a2e]"
                  : "bg-[#242438] text-[#f5f0e8]/70 hover:text-[#f5f0e8] border border-[#f5f0e8]/10 hover:border-[#d4a574]/30"
              }`}
            >
              {cat === "all" ? "All Projects" : cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, i) => (
            <motion.div
              key={`${item.title}-${i}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <img
                src={item.before}
                alt={`${item.title} - Before`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#d4a574]/20 text-[#d4a574] text-xs font-medium">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-[#f5f0e8]">
                  {item.title}
                </h3>
              </div>

              {/* Camera Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1a1a2e]/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Camera className="w-5 h-5 text-[#d4a574]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
