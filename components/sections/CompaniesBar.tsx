"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { getAssetPath } from "@/lib/pathHelper";

type Company = {
  index: string;
  name: string;
  logo: string;
  roleEn: string;
  roleFr: string;
  detailEn: string;
  detailFr: string;
  city: string;
  href?: string;
};

const companies: Company[] = [
  {
    index: "01",
    name: "AFRIMET MAROC",
    logo: "/companies/afrimetmaroc.png",
    roleEn: "Web Development",
    roleFr: "Site Web",
    detailEn: "Metrology & calibration platform",
    detailFr: "Plateforme métrologie & étalonnage",
    city: "Mohammedia",
    href: "https://www.afrimetmaroc.ma",
  },
  {
    index: "02",
    name: "SEOCOM",
    logo: "/companies/seocom.jpg",
    roleEn: "Internship · 1 mo",
    roleFr: "Stage · 1 mois",
    detailEn: "Front-end billing app (Syndiconnect)",
    detailFr: "Front-end facturation (Syndiconnect)",
    city: "Marrakech",
  },
  {
    index: "03",
    name: "ABH Oum Er-Rbia",
    logo: "/companies/abhoer.jpg",
    roleEn: "Internship · 1 mo",
    roleFr: "Stage · 1 mois",
    detailEn: "IT systems, media & hosting",
    detailFr: "Systèmes d'info, médias & hébergement",
    city: "Beni Mellal",
  },
];

export default function CompaniesBar() {
  const { lang } = useLanguage();

  return (
    <section
      id="companies"
      className="relative bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[195px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800/80">
          {/* Left editorial label */}
          <div className="px-4 py-3.5 lg:py-4 flex flex-col justify-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
              {lang === "fr" ? "Parcours" : "Track Record"}
            </span>
            <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
              {lang === "fr"
                ? "Entreprises & Collaborations"
                : "Companies & Collaborations"}
            </p>
          </div>

          {/* Right hairline-divided company strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800/80">
            {companies.map((company, idx) => {
              const role = lang === "fr" ? company.roleFr : company.roleEn;
              const detail = lang === "fr" ? company.detailFr : company.detailEn;

              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="group h-full px-4 py-3.5 lg:py-4 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors duration-200"
                >
                  {/* Compact logo tile */}
                  <div className="w-12 h-10 rounded-lg bg-white p-1 ring-1 ring-slate-200/90 dark:ring-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={getAssetPath(company.logo)}
                      alt={company.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Left-aligned editorial metadata */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-[13px] font-semibold tracking-tight text-slate-900 dark:text-white truncate">
                        {company.name}
                      </h3>
                      {company.href ? (
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-600 shrink-0">
                          {company.index}
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {detail}
                    </p>

                    <div className="flex items-center gap-1.5 mt-1 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                      <span>{role}</span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-slate-500 dark:text-slate-500">{company.city}</span>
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
                  {content}
                </a>
              ) : (
                <div key={company.name} className="h-full">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
