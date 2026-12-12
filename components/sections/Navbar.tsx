"use client";

import ThemeToggle from "../ui/ThemeToggle";
import LanguageToggle from "../ui/LanguageToggle";
import { useLanguage } from "@/lib/LanguageContext";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, Palette, TrendingUp } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const navItemsByLang = {
  en: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ],
  fr: [
    { name: "Accueil", href: "#home" },
    { name: "À propos", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projets", href: "#portfolio" },
    { name: "Compétences", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ],
};

export default function Navbar() {
  const { lang } = useLanguage();
  const navItems = navItemsByLang[lang];
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((i) => i.href);
      let current = "#home";
      for (const href of sections) {
        const el = document.querySelector(href) as HTMLElement | null;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const threshold = Math.min(200, el.offsetHeight / 3);
        if (rect.top <= threshold && rect.bottom >= threshold) {
          current = href;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll as EventListener);
  }, []);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    setActive(href);

    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }

    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/80 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18 gap-4">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-2 lg:gap-2.5 cursor-pointer shrink-0 whitespace-nowrap"
            onClick={() => scrollToSection("#home")}
          >
            <span className="text-base lg:text-lg xl:text-xl font-bold font-montserrat bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Software
            </span>
            <div className="flex items-center gap-1">
              <Code2 className="w-5 h-5 lg:w-6 lg:h-6 text-indigo-500" />
              <Palette className="w-4 h-4 lg:w-5 lg:h-5 text-purple-500" />
              <TrendingUp className="w-4 h-4 lg:w-5 lg:h-5 text-pink-500" />
            </div>
            <span className="text-base lg:text-lg xl:text-xl font-bold font-montserrat bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Engineer
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800/80 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <LanguageToggle />
            <ThemeToggle />
            <button
              onClick={() => scrollToSection("#contact")}
              className="whitespace-nowrap px-4 py-2 text-xs lg:text-sm bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold hover:opacity-90 transition-all duration-200 shadow-sm"
            >
              {lang === "fr" ? "Parlons-en" : "Let's Talk"}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2.5 md:hidden ml-auto">
            <LanguageToggle />
            <ThemeToggle />
            
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-900 dark:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/98 dark:bg-slate-950/98 backdrop-blur-md border-t border-slate-200 dark:border-slate-800"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => scrollToSection(item.href)}
                  className={`block w-full text-left py-2 transition-colors ${
                    active === item.href
                      ? "text-indigo-600 dark:text-white font-bold"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {item.name}
                </motion.button>
              ))}
              
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => scrollToSection("#contact")}
                className="w-full px-6 py-3 bg-linear-to-r from-indigo-500 to-pink-500 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
              >
                {lang === "fr" ? "Parlons-en" : "Let's Talk"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}