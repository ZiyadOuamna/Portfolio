"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Star,
  CheckCircle2,
  Linkedin,
  FileText,
  Globe,
  MessageSquareText,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { getAssetPath } from "@/lib/pathHelper";

type Company = {
  name: string;
  logo: string;
  detailEn: string;
  detailFr: string;
  city: string;
  roleEn: string;
  roleFr: string;
  badgeType: "verified" | "linkedin";
  badgeEn: string;
  badgeFr: string;
  quoteEn: string;
  quoteFr: string;
  authorEn: string;
  authorFr: string;
  tagsEn: string[];
  tagsFr: string[];
  href?: string;
  recommendationUrl?: string; // LinkedIn post or recommendation link
  certificateUrl?: string; // Attestation de stage PDF / image link
};

// Edit quotes, authors, LinkedIn post URLs, and attestation links here
const companies: Company[] = [
  {
    name: "AFRIMET MAROC",
    logo: "/companies/afrimetmaroc.png",
    detailEn: "Metrology & calibration platform",
    detailFr: "Plateforme métrologie & étalonnage",
    city: "Mohammedia",
    roleEn: "Freelance · 2026",
    roleFr: "Freelance · 2026",
    badgeType: "verified",
    badgeEn: "Verified Recommendation",
    badgeFr: "Recommandation Vérifiée",
    quoteEn:
      "\"Ziyad transformed our online presence with a modern, high-performing platform. His work on SEO and UX generated leads from the very first weeks. Rigorous, responsive, and very professional!\"",
    quoteFr:
      "\"Ziyad a transformé notre présence en ligne avec une plateforme moderne et performante. Son travail sur le SEO et l'UX a généré des leads dès les premières semaines. Rigoureux, réactif et très professionnel !\"",
    authorEn: "— General Management · AFRIMET MAROC",
    authorFr: "— Direction · AFRIMET MAROC",
    tagsEn: ["Web Dev", "SEO", "UI/UX"],
    tagsFr: ["Dév. Web", "SEO", "UI/UX"],
    href: "https://www.afrimetmaroc.ma",
    recommendationUrl: undefined,
  },
  {
    name: "SEOCOM",
    logo: "/companies/seocom.jpg",
    detailEn: "Front-end billing app (Syndiconnect)",
    detailFr: "Front-end facturation (Syndiconnect)",
    city: "Marrakech",
    roleEn: "Internship · 1 mo",
    roleFr: "Stage · 1 mois",
    badgeType: "linkedin",
    badgeEn: "LinkedIn Recommendation",
    badgeFr: "Recommandation LinkedIn",
    quoteEn:
      "\"Exemplary integration of our Syndiconnect billing interface. Ziyad is autonomous, proactive, and masters modern front-end technologies. A valuable asset to our team!\"",
    quoteFr:
      "\"Une intégration exemplaire de notre interface Syndiconnect. Ziyad est autonome, force de proposition et maîtrise les technos front-end modernes. Un atout précieux pour notre équipe !\"",
    authorEn: "— Team Lead · SEOCOM",
    authorFr: "— Encadrant · SEOCOM",
    tagsEn: ["Front-end", "Syndiconnect", "UI/UX"],
    tagsFr: ["Front-end", "Syndiconnect", "UI/UX"],
    recommendationUrl: undefined,
    certificateUrl: undefined,
  },
  {
    name: "ABH Oum Er-Rbia",
    logo: "/companies/abhoer.jpg",
    detailEn: "IT systems, media & hosting",
    detailFr: "Systèmes d'info, médias & hébergement",
    city: "Beni Mellal",
    roleEn: "Internship · 1 mo",
    roleFr: "Stage · 1 mois",
    badgeType: "verified",
    badgeEn: "Verified Recommendation",
    badgeFr: "Recommandation Vérifiée",
    quoteEn:
      "\"Excellent contribution to modernizing our IT systems and asset management platform. Curious, rigorous, and gifted with remarkable team spirit throughout his mission.\"",
    quoteFr:
      "\"Excellente contribution à la modernisation de nos systèmes d'information. Curieux, rigoureux et doté d'un esprit d'équipe remarquable tout au long de sa mission.\"",
    authorEn: "— IT Systems Dept. · ABH Oum Er-Rbia",
    authorFr: "— Service SI · ABH Oum Er-Rbia",
    tagsEn: ["IT Systems", "Hosting", "Media"],
    tagsFr: ["Systèmes d'Info", "Hébergement", "Médias"],
    certificateUrl: undefined,
  },
];

export default function CompaniesBar() {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState<Company | null>(null);

  return (
    <section
      id="companies"
      className="relative py-10 md:py-12 bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 block mb-1">
            {lang === "fr" ? "PARCOURS" : "TRACK RECORD"}
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {lang === "fr"
                ? "Entreprises & Collaborations"
                : "Companies & Collaborations"}
            </h2>
            <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
              {lang === "fr"
                ? "RECOMMANDATIONS & RÉSULTATS · 3 collaborations"
                : "RECOMMENDATIONS & RESULTS · 3 collaborations"}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {lang === "fr"
              ? "Ce qu'en disent les équipes et clients avec qui j'ai collaboré"
              : "What teams and clients I've collaborated with say"}
          </p>
        </div>

        {/* 3 Compact Recommendation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {companies.map((company, idx) => {
            const role = lang === "fr" ? company.roleFr : company.roleEn;
            const detail = lang === "fr" ? company.detailFr : company.detailEn;
            const badge = lang === "fr" ? company.badgeFr : company.badgeEn;
            const quote = lang === "fr" ? company.quoteFr : company.quoteEn;
            const author = lang === "fr" ? company.authorFr : company.authorEn;
            const tags = lang === "fr" ? company.tagsFr : company.tagsEn;

            return (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between rounded-2xl p-3.5 md:p-4
                  bg-slate-50/70 dark:bg-slate-900/75
                  border border-slate-200/80 dark:border-indigo-500/25
                  hover:border-indigo-400/70 dark:hover:border-purple-500/50
                  shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <div>
                  {/* Top: Logo + Company info */}
                  <div className="flex items-start gap-2.5 mb-2.5">
                    <div className="w-10 h-10 rounded-lg bg-white p-1 ring-1 ring-slate-200/90 dark:ring-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={getAssetPath(company.logo)}
                        alt={company.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-xs md:text-sm font-bold text-slate-900 dark:text-white truncate">
                          {company.name}
                        </h3>
                        {company.href && (
                          <a
                            href={company.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${company.name}`}
                            className="text-slate-400 hover:text-indigo-500 dark:hover:text-white transition-colors shrink-0"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {detail} · {company.city}
                      </p>
                      <span className="inline-block mt-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {role}
                      </span>
                    </div>
                  </div>

                  {/* Stars + Verified/LinkedIn badge */}
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    {company.badgeType === "linkedin" ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25">
                        <Linkedin className="w-2.5 h-2.5" />
                        {badge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        {badge}
                      </span>
                    )}
                  </div>

                  {/* Recommendation Quote Box */}
                  <div className="rounded-xl p-2.5 mb-2.5 bg-white/80 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800">
                    <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                      {quote}
                    </p>
                    <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-1.5 truncate">
                      {author}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-2.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Links */}
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                  {company.href && (
                    <a
                      href={company.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                    >
                      <Globe className="w-3 h-3" />
                      <span>{lang === "fr" ? "Voir le site" : "Visit site"}</span>
                    </a>
                  )}

                  {company.recommendationUrl && (
                    <a
                      href={company.recommendationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                    >
                      <Linkedin className="w-3 h-3" />
                      <span>{lang === "fr" ? "Post LinkedIn" : "LinkedIn post"}</span>
                    </a>
                  )}

                  {company.certificateUrl && (
                    <a
                      href={getAssetPath(company.certificateUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-white transition-colors font-medium"
                    >
                      <FileText className="w-3 h-3" />
                      <span>{lang === "fr" ? "Attestation" : "Certificate"}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelected(company)}
                    className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-colors font-medium ml-auto"
                  >
                    <MessageSquareText className="w-3 h-3" />
                    <span>{lang === "fr" ? "Lire le feedback" : "Read feedback"}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full Feedback Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 ring-1 ring-slate-200 flex items-center justify-center shrink-0">
                <img
                  src={getAssetPath(selected.logo)}
                  alt={selected.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {selected.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === "fr" ? selected.roleFr : selected.roleEn} · {selected.city}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            <blockquote className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-4">
              {lang === "fr" ? selected.quoteFr : selected.quoteEn}
              <footer className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {lang === "fr" ? selected.authorFr : selected.authorEn}
              </footer>
            </blockquote>

            <div className="flex flex-wrap items-center gap-2">
              {selected.href && (
                <a
                  href={selected.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-indigo-600 hover:bg-indigo-700 text-white transition"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{lang === "fr" ? "Voir le site" : "Visit site"}</span>
                </a>
              )}
              {selected.recommendationUrl && (
                <a
                  href={selected.recommendationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 transition"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>{lang === "fr" ? "Post LinkedIn" : "LinkedIn post"}</span>
                </a>
              )}
              {selected.certificateUrl && (
                <a
                  href={getAssetPath(selected.certificateUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{lang === "fr" ? "Attestation de stage" : "Certificate"}</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
