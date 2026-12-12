"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-0.5 p-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700"
    >
      <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 ml-1.5 mr-0.5 hidden sm:block" />
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2 py-0.5 text-xs font-semibold rounded-full transition-all duration-200 ${
          lang === "en"
            ? "bg-indigo-600 text-white shadow-sm"
            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={`px-2 py-0.5 text-xs font-semibold rounded-full transition-all duration-200 ${
          lang === "fr"
            ? "bg-indigo-600 text-white shadow-sm"
            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        }`}
      >
        FR
      </button>
    </div>
  );
}
