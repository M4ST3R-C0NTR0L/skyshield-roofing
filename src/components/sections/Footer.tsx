"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#12121f] relative overflow-hidden">
      {/* Top Border */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[#d4a574]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#d4a574] to-[#c17f59] flex items-center justify-center shadow-lg">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-7 h-7 text-[#1a1a2e]"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V7l7-4 7 4v14" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-[#f5f0e8] leading-tight">
                  SkyShield
                </span>
                <span className="text-[10px] text-[#d4a574] uppercase tracking-[0.15em] font-medium">
                  Roofing Co.
                </span>
              </div>
            </div>
            <p className="text-[#f5f0e8]/50 text-sm leading-relaxed mb-6">
              Miami&apos;s premier roofing contractor. Protecting homes and businesses across South Florida for over 25 years.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#242438] flex items-center justify-center hover:bg-[#d4a574]/20 transition-colors group"
                  aria-label={social.platform}
                >
                  {social.platform === "facebook" && (
                    <svg className="w-5 h-5 text-[#f5f0e8]/60 group-hover:text-[#d4a574]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" />
                    </svg>
                  )}
                  {social.platform === "instagram" && (
                    <svg className="w-5 h-5 text-[#f5f0e8]/60 group-hover:text-[#d4a574]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <rect x="2" y="2" width="20" height="20" rx="5" strokeWidth="2" />
                      <circle cx="12" cy="12" r="4" strokeWidth="2" />
                      <circle cx="18" cy="6" r="1" fill="currentColor" />
                    </svg>
                  )}
                  {social.platform === "linkedin" && (
                    <svg className="w-5 h-5 text-[#f5f0e8]/60 group-hover:text-[#d4a574]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-[#f5f0e8] mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#f5f0e8]/50 hover:text-[#d4a574] transition-colors text-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-[#f5f0e8] mb-6">Our Services</h3>
            <ul className="space-y-3">
              {siteConfig.services.map((service) => (
                <li key={service.title}>
                  <span className="text-[#f5f0e8]/50 text-sm">{service.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-[#f5f0e8] mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#d4a574] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f0e8]/50 text-sm">Phone</p>
                  <a href={`tel:${siteConfig.company.phone}`} className="text-[#f5f0e8] hover:text-[#d4a574] transition-colors">
                    {siteConfig.company.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#d4a574] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f0e8]/50 text-sm">Email</p>
                  <a href={`mailto:${siteConfig.company.email}`} className="text-[#f5f0e8] hover:text-[#d4a574] transition-colors">
                    {siteConfig.company.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#d4a574] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f0e8]/50 text-sm">Location</p>
                  <span className="text-[#f5f0e8]">{siteConfig.company.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#d4a574] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f0e8]/50 text-sm">Emergency</p>
                  <span className="text-[#f5f0e8]">{siteConfig.company.hours}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#f5f0e8]/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#f5f0e8]/40 text-sm">
              © {currentYear} {siteConfig.company.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-[#f5f0e8]/40 text-sm">
                FL Lic. #{siteConfig.company.license}
              </span>
              <span className="text-[#f5f0e8]/40 text-sm">
                |
              </span>
              <span className="text-[#f5f0e8]/40 text-sm">
                Privacy Policy
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
