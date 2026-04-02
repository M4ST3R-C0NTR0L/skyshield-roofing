"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${i < rating ? "text-[#d4a574] fill-[#d4a574]" : "text-[#f5f0e8]/20"}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#242438] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4a574]/5 rounded-full blur-3xl" />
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
            Testimonials
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            What Our Clients Say
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Hear from homeowners across South Florida.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative bg-[#1a1a2e]/50 backdrop-blur-sm rounded-2xl p-8 border border-[#f5f0e8]/5 hover:border-[#d4a574]/30 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4a574] to-[#c17f59] flex items-center justify-center">
                  <Quote className="w-5 h-5 text-[#1a1a2e]" />
                </div>
              </div>

              {/* Stars */}
              <div className="mt-4 mb-6">
                <StarRating rating={testimonial.rating} />
              </div>

              {/* Quote */}
              <blockquote className="text-[#f5f0e8]/80 text-base leading-relaxed mb-8">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4a574] to-[#c17f59] flex items-center justify-center font-heading font-bold text-[#1a1a2e] text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-bold text-[#f5f0e8]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#f5f0e8]/50">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
