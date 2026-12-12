"use client";

import { motion } from "framer-motion";
import { Trophy, Calendar, MapPin, Users, ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

type HackathonItem = {
  titleEn: string;
  titleFr: string;
  projectEn: string;
  projectFr: string;
  descriptionEn: string;
  descriptionFr: string;
  dateEn: string;
  dateFr: string;
  locationEn: string;
  locationFr: string;
  roleEn: string;
  roleFr: string;
  badgeEn: string;
  badgeFr: string;
  tags: string[];
  link?: string;
};

// Edit this array with your real hackathon details
const hackathons: HackathonItem[] = [
  {
    titleEn: "Hackathon Name — Edition 2026",
    titleFr: "Nom du Hackathon — Édition 2026",
    projectEn: "Project Name",
    projectFr: "Nom du Projet",
    descriptionEn:
      "Participated in an intensive hackathon focused on building an innovative digital solution within a limited timeframe, collaborating closely on ideation, UI/UX design, and full-stack development.",
    descriptionFr:
      "Participation à un hackathon intensif visant à concevoir une solution digitale innovante en un temps limité, en collaborant sur l'idéation, le design UI/UX et le développement full-stack.",
    dateEn: "2026",
    dateFr: "2026",
    locationEn: "Morocco",
    locationFr: "Maroc",
    roleEn: "Full Stack Developer & Designer",
    roleFr: "Développeur Full Stack & Designer",
    badgeEn: "Participant",
    badgeFr: "Participant",
    tags: ["React", "Next.js", "UI/UX", "Teamwork"],
    link: undefined,
  },
];

export default function Hackathon() {
  const { lang } = useLanguage();

  return (
    <section
      id="hackathons"
      className="relative py-16 md:py-24 bg-white dark:bg-slate-900/50 transition-colors duration-300 overflow-hidden"
    >
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 md:mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <Trophy className="w-3.5 h-3.5" />
            {lang === "fr" ? "Expérience & Compétition" : "Experience & Competition"}
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            {lang === "fr" ? (
              <>
                Hackathons &{" "}
                <span className="bg-linear-to-r from-amber-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">
                  Challenges
                </span>
              </>
            ) : (
              <>
                Hackathons &{" "}
                <span className="bg-linear-to-r from-amber-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">
                  Challenges
                </span>
              </>
            )}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm max-w-2xl mx-auto">
            {lang === "fr"
              ? "Moments marquants où créativité, rapidité d'exécution et travail d'équipe se rencontrent."
              : "Highlights where creativity, rapid execution, and teamwork come together."}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="space-y-6">
          {hackathons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl overflow-hidden
                bg-slate-50 dark:bg-slate-900/80
                border border-slate-200/80 dark:border-slate-800
                hover:border-amber-400/50 dark:hover:border-amber-500/40
                shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="grid md:grid-cols-[240px_1fr]">
                {/* Left Visual Banner */}
                <div className="relative flex flex-col items-center justify-center p-6 bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl" />
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
                    <Trophy className="w-7 h-7 text-amber-400" />
                  </div>
                  <span className="relative z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    <Sparkles className="w-3 h-3" />
                    {lang === "fr" ? item.badgeFr : item.badgeEn}
                  </span>
                </div>

                {/* Right Content */}
                <div className="p-5 md:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                        {lang === "fr" ? item.dateFr : item.dateEn}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-pink-500" />
                        {lang === "fr" ? item.locationFr : item.locationEn}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-500" />
                        {lang === "fr" ? item.roleFr : item.roleEn}
                      </span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-1">
                      {lang === "fr" ? item.titleFr : item.titleEn}
                    </h3>
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
                      {lang === "fr" ? `Projet : ${item.projectFr}` : `Project: ${item.projectEn}`}
                    </p>
                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {lang === "fr" ? item.descriptionFr : item.descriptionEn}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        <span>{lang === "fr" ? "Voir plus" : "View More"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
