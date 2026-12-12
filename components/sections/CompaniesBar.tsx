"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { getAssetPath } from "@/lib/pathHelper";

type Company = {
  name: string;
  shortName?: string;
  logo: string;
  roleEn: string;
  roleFr: string;
  city: string;
  href?: string;
};

const companies: Company[] = [
  {
    name: "AFRIMET MAROC",
    logo: "/companies/afrimetmaroc.png",
    roleEn: "Website Development",
    roleFr: "Création de Site Web",
    city: "Mohammedia",
    href: "https://www.afrimetmaroc.ma",
  },
  {
    name: "SEOCOM",
    logo: "/companies/seocom.jpg",
    roleEn: "Internship • 1 month",
    roleFr: "Stage • 1 mois",
    city: "Marrakech",
  },
  {
    name: "Agence du Bassin Hydraulique de l'Oum Er-Rbia",
    shortName: "ABH Oum Er-Rbia",
    logo: "/companies/abhoer.jpg",
    roleEn: "Internship • 1 month",
    roleFr: "Stage • 1 mois",
    city: "Beni Mellal",
  },
];

export default function CompaniesBar() {
  const { lang } = useLanguage();

  return (
    <section
      id="companies"
      className="relative py-10 md:py-14 bg-slate-50/80 dark:bg-slate-950/90 border-y border-slate-200/70 dark:border-slate-800/70 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-6 md:mb-8">
          {lang === "fr"
            ? "Entreprises • Stages & Projets Clients"
            : "Companies • Internships & Client Work"}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {companies.map((company, idx) => {
            const role = lang === "fr" ? company.roleFr : company.roleEn;

            const card = (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group h-full flex flex-col items-center text-center gap-3.5 p-5 rounded-2xl
                  bg-white dark:bg-slate-900/80
                  border border-slate-200/80 dark:border-slate-800
                  hover:border-indigo-300 dark:hover:border-indigo-500/50
                  shadow-xs hover:shadow-lg hover:-translate-y-0.5
                  transition-all duration-300"
              >
                {/* Crisp white logo container for both light & dark modes */}
                <div className="w-full h-24 rounded-xl bg-white border border-slate-100 dark:border-slate-200/20 flex items-center justify-center p-3 overflow-hidden shadow-xs">
                  <img
                    src={getAssetPath(company.logo)}
                    alt={company.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Company details */}
                <div className="flex flex-col items-center gap-1.5 flex-1 justify-between w-full">
                  <div className="flex items-center justify-center gap-1.5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {company.shortName || company.name}
                    </h3>
                    {company.href && (
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200/70 dark:border-indigo-500/30">
                      {role}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3 h-3 text-pink-500" />
                      {company.city}
                    </span>
                  </div>
                </div>
              </motion.div>
            );

            return company.href ? (
              <a
                key={company.name}
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {card}
              </a>
            ) : (
              <div key={company.name} className="h-full">
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
