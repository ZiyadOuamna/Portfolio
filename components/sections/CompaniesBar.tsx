"use client";

import { motion } from "framer-motion";
import { Building2, Briefcase, Globe, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

type Company = {
  name: string;
  roleEn: string;
  roleFr: string;
  href?: string;
  icon: "globe" | "briefcase" | "building";
};

// Edit this array with your real internships and client companies
const companies: Company[] = [
  {
    name: "AFRIMET MAROC",
    roleEn: "Website",
    roleFr: "Site Web",
    href: "https://www.afrimetmaroc.ma",
    icon: "globe",
  },
  {
    name: "Company Name 1",
    roleEn: "Internship",
    roleFr: "Stage",
    icon: "briefcase",
  },
  {
    name: "Company Name 2",
    roleEn: "Client",
    roleFr: "Client",
    icon: "building",
  },
  {
    name: "Company Name 3",
    roleEn: "Internship",
    roleFr: "Stage",
    icon: "briefcase",
  },
  {
    name: "Company Name 4",
    roleEn: "Website",
    roleFr: "Site Web",
    icon: "globe",
  },
];

const iconMap = {
  globe: Globe,
  briefcase: Briefcase,
  building: Building2,
};

export default function CompaniesBar() {
  const { lang } = useLanguage();
  const loopItems = [...companies, ...companies];

  return (
    <section
      id="companies"
      className="relative py-8 md:py-10 bg-slate-50/80 dark:bg-slate-950/90 border-y border-slate-200/70 dark:border-slate-800/70 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
        <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          {lang === "fr"
            ? "Entreprises • Stages & Projets Clients"
            : "Companies • Internships & Client Work"}
        </p>
      </div>

      {/* Edge fade masks */}
      <div className="relative flex overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 bg-linear-to-r from-slate-50 dark:from-slate-950 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 bg-linear-to-l from-slate-50 dark:from-slate-950 to-transparent z-10" />

        <motion.div
          className="flex shrink-0 items-center gap-4 md:gap-6 pr-4 md:pr-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {loopItems.map((company, idx) => {
            const Icon = iconMap[company.icon];
            const role = lang === "fr" ? company.roleFr : company.roleEn;

            const card = (
              <div
                className="group flex items-center gap-3 px-4 py-2.5 rounded-full
                  bg-white dark:bg-slate-900/80
                  border border-slate-200/80 dark:border-slate-800
                  hover:border-indigo-300 dark:hover:border-indigo-500/50
                  shadow-xs hover:shadow-md transition-all duration-200 whitespace-nowrap"
              >
                <div className="w-7 h-7 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="text-xs md:text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {company.name}
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {role}
                </span>
                {company.href && (
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                )}
              </div>
            );

            return company.href ? (
              <a
                key={`${company.name}-${idx}`}
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                {card}
              </a>
            ) : (
              <div key={`${company.name}-${idx}`} className="shrink-0">
                {card}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
