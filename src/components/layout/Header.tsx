"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const navItems = siteConfig.navigation;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#1a1a2e]/95 backdrop-blur-md shadow-2xl shadow-black/30 border-b border-[#d4a574]/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#d4a574] to-[#c17f59] flex items-center justify-center shadow-lg group-hover:shadow-[#d4a574]/30 transition-shadow duration-300">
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
                <span className="font-heading font-bold text-lg text-[#f5f0e8] leading-tight tracking-tight">
                  SkyShield
                </span>
                <span className="text-[10px] text-[#d4a574] uppercase tracking-[0.15em] font-medium">
                  Roofing Co.
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-4 py-2 text-sm font-medium text-[#f5f0e8]/80 hover:text-[#d4a574] transition-colors duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#d4a574] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              ))}
            </nav>

            {/* CTA & Phone */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${siteConfig.company.phone}`}
                className="flex items-center gap-2 text-[#d4a574] hover:text-[#f5f0e8] transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">{siteConfig.company.phone}</span>
              </a>
              <Button
                onClick={() => {
                  const cta = document.getElementById("contact");
                  cta?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-gradient-to-r from-[#d4a574] to-[#c17f59] text-[#1a1a2e] font-semibold hover:shadow-lg hover:shadow-[#d4a574]/30 transition-all duration-300 min-h-[44px] px-6"
              >
                Get Free Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg hover:bg-[#242438] transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#f5f0e8]" />
              ) : (
                <Menu className="w-6 h-6 text-[#f5f0e8]" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#1a1a2e]/98 backdrop-blur-lg lg:hidden pt-24"
          >
            <nav className="flex flex-col items-center gap-2 p-6">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-full max-w-sm px-6 py-4 text-center text-lg font-medium text-[#f5f0e8] hover:text-[#d4a574] hover:bg-[#242438]/50 rounded-xl transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 flex flex-col gap-3 w-full max-w-sm"
              >
                <a
                  href={`tel:${siteConfig.company.phone}`}
                  className="flex items-center justify-center gap-2 py-4 text-[#d4a574] border border-[#d4a574]/30 rounded-xl"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">{siteConfig.company.phone}</span>
                </a>
                <Button
                  onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-[#d4a574] to-[#c17f59] text-[#1a1a2e] font-semibold min-h-[48px]"
                >
                  Get Free Quote
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
