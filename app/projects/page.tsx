"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Image from "next/image";
import { getAssetPath } from "@/lib/pathHelper";
import { useLanguage } from "@/lib/LanguageContext";

type Project = {
  title: string;
  titleFr?: string;
  domain: "development" | "design";
  description: string;
  descriptionFr?: string;
  tags: string[];
  link?: string;
  images?: string[];
};

const allProjects: Project[] = [
  /*development*/
  {
    title: "afrimetmaroc.ma — Metrology & Calibration Website",
    titleFr: "afrimetmaroc.ma — Site Métrologie & Étalonnage",
    domain: "development",
    description: "End-to-end website built and deployed from scratch for Afrimet Maroc, a metrology and calibration laboratory in Morocco, including full UI/UX, multilingual support, and hosting.",
    descriptionFr: "Site web complet conçu et déployé de A à Z pour Afrimet Maroc, laboratoire de métrologie et d'étalonnage au Maroc, incluant design UI/UX, support multilingue et hébergement.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://www.afrimetmaroc.ma",
    images: [
      "/projects/Development/afrimetmaroc/home.png",
      "/projects/Development/afrimetmaroc/engagements.png",
      "/projects/Development/afrimetmaroc/store.png",
    ]
  },
  { 
    title: "Cleaning Services Management Platform", 
    domain: "development", 
    description: "It allows users to book, track, and manage their services with ease.", 
    tags: ["React", "Laravel", "Tailwind CSS"],
    images: [
      "/projects/Development/C/profile.jpeg",
      "/projects/Development/C/heroC.jpeg",
      "/projects/Development/C/login.jpeg",
      "/projects/Development/C/signup.jpeg",
      "/projects/Development/C/how.jpeg",
      "/projects/Development/C/services.jpeg",
      "/projects/Development/C/bordfreelancer.jpeg",
      "/projects/Development/C/bordClient.jpeg",
      "/projects/Development/C/chatbot.jpeg",
      "/projects/Development/C/payment.jpeg",
      "/projects/Development/C/ticket.jpeg",
      "/projects/Development/C/remboursement.jpeg",
      "/projects/Development/C/avis.jpeg",
      "/projects/Development/C/contact.jpeg",
      "/projects/Development/C/footer.jpeg",
      "/projects/Development/C/details.jpeg",
    ]
  },
  { title: "Digital Agency Landing Page For Mailing", 
    domain: "development", 
    description: "A modern agency showcase with a dark theme featuring services, value propositions, and a conversion-focused interface.", 
    tags: ["Html", "Css"], 
    images: [
      "/projects/Development/W/1.png",
      "/projects/Development/W/2.png",
    ]
  },
  { title: "School Enrollment Management Platform", 
    domain: "development", 
    description: "A centralized platform designed to simplify and automate student enrollment in schools, allowing users to manage applications, track admissions, and streamline the registration process efficiently.", 
    tags: ["html", "css", "javascript", "php", "mysql"], 
    images: [
      "/projects/Development/inscriptionenclic/form-inscription.jpeg",
      "/projects/Development/inscriptionenclic/home.jpeg",
      "/projects/Development/inscriptionenclic/connexion-alert.jpeg",
      "/projects/Development/inscriptionenclic/form-login.jpeg",
      "/projects/Development/inscriptionenclic/infos-auth-incorrect.jpeg",
      "/projects/Development/inscriptionenclic/infos-deja-existe.jpeg",
    ]
  },

  /*design*/
  {
    title: "Logo and Banner for Designer Store",
    domain: "design",
    description: "Logo and banner design for an online store specializing in designer products, aiming to create a luxurious and appealing brand image.",
    tags: ["illustrator","Canva"],
    images: [
      "/projects/Design/store design for designer/banniere.png",
      "/projects/Design/store design for designer/Logo.png",
    ]
  },
  
  {
    title: "Restaurant Menu Design",
    domain: "design",
    description: "Attractive and user-friendly menu design for a restaurant, highlighting various dishes with appealing visuals and organized layout.",
    tags: ["illustrator"],
    images: [
      "/projects/Design/Menu/travail final.png",
      "/projects/Design/Menu/le menu.png",
      "/projects/Design/Menu/ouverture de menu.png",
    ]
  }
];

const filters = [
  { key: "all", label: "All", labelFr: "Tous" },
  { key: "development", label: "Development", labelFr: "Développement" },
  { key: "design", label: "Design", labelFr: "Design" },
] as const;

function ProjectsContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("all");

  useEffect(() => {
    const f = searchParams?.get("filter");
    if (f && filters.some((x) => x.key === f)) {
      setActive(f as (typeof filters)[number]["key"]);
    }
  }, [searchParams]);

  const visible = useMemo(() => {
    if (active === "all") return allProjects;
    return allProjects.filter(p => p.domain === active);
  }, [active]);

  const gradientFor = (domain: Project["domain"]) => {
    switch (domain) {
      case "development":
        return "from-indigo-500 to-blue-600";
      case "design":
        return "from-purple-500 to-pink-600";
      default:
        return "from-indigo-500 to-pink-500";
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-slate-900 dark:text-white">
              {lang === "fr" ? "Tous les Projets" : "All Projects"}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {lang === "fr" ? "Parcourez les projets filtrés par domaine." : "Browse projects filtered by domain."}
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`px-4 py-2 rounded-full border transition-all text-sm font-medium ${
                  active === f.key
                    ? "border-indigo-500 bg-indigo-500 text-white shadow-md dark:shadow-indigo-500/20"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
                }`}
              >
                {lang === "fr" ? f.labelFr : f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} gradientFor={gradientFor} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-slate-600 dark:text-slate-400">Loading projects...</div>
      </div>
    }>
      <ProjectsContent />
    </Suspense>
  );
}

function LiveSitePill({ href, label, large = false }: { href: string; label: string; large?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`group/link inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 ${
        large
          ? "px-4 py-2 text-xs sm:text-sm bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 shadow-md"
          : "px-2.5 py-1 text-[11px] bg-slate-950/75 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-md shadow-sm"
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  );
}

function ProjectCard({ project, index, gradientFor }: { project: Project; index: number; gradientFor: (domain: Project["domain"]) => string }) {
  const { lang } = useLanguage();
  const displayTitle = lang === "fr" && project.titleFr ? project.titleFr : project.title;
  const displayDescription = lang === "fr" && project.descriptionFr ? project.descriptionFr : project.description;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const hasImages = project.images && project.images.length > 0;
  const totalImages = hasImages ? project.images!.length : 0;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev + 1) % totalImages);
    }
  };

  const prevImage = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onClick={() => setIsModalOpen(true)}
        className="group relative rounded-2xl overflow-hidden cursor-pointer
          bg-white dark:bg-slate-800/50 
          border border-slate-200 dark:border-slate-700 
          shadow-sm dark:shadow-none
          hover:shadow-xl dark:hover:shadow-indigo-500/10 hover:border-indigo-200 dark:hover:border-slate-600
          transition-all duration-300 flex flex-col h-full"
      >
        {/* Image Section */}
        {hasImages ? (
          <div className="relative h-56 bg-slate-200 dark:bg-slate-900 overflow-hidden">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <Image
              src={getAssetPath(project.images![currentImageIndex])}
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={index === 0}
            />
          </motion.div>

          <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none" />

          {/* Top-left live site badge */}
          {project.link && (
            <div className="absolute top-2.5 left-2.5 z-20">
              <LiveSitePill
                href={project.link}
                label={lang === "fr" ? "Voir le site" : "Live Site"}
              />
            </div>
          )}

          {/* Subtle hover hint at bottom */}
          <div className="absolute bottom-2.5 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
            <span className="text-xs font-medium text-white/90 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              {lang === "fr" ? "Voir les détails" : "View details"}
            </span>
          </div>

          {/* Navigation buttons (appear on hover) */}
          {totalImages > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="opacity-0 group-hover:opacity-100 absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-950/60 backdrop-blur-md border border-white/15 rounded-full flex items-center justify-center hover:bg-slate-900 transition-all duration-200 z-20"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="opacity-0 group-hover:opacity-100 absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-950/60 backdrop-blur-md border border-white/15 rounded-full flex items-center justify-center hover:bg-slate-900 transition-all duration-200 z-20"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </>
          )}

          {/* Image counter */}
          {totalImages > 1 && (
            <div className="absolute top-2.5 right-2.5 bg-slate-950/65 px-2 py-0.5 rounded-full text-[11px] font-medium text-white/90 backdrop-blur-md border border-white/10 z-20">
              {currentImageIndex + 1}/{totalImages}
            </div>
          )}
        </div>
      ) : (
        <div className="relative h-24 bg-slate-100 dark:bg-slate-900">
          <div className={`absolute inset-0 bg-linear-to-br ${gradientFor(project.domain)} opacity-20 dark:opacity-50`} />
          <div className="absolute inset-0 flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold text-sm capitalize">
            {project.domain}
          </div>
          {/* Hover overlay with external link */}
          {project.link && (
            <div className="absolute top-2.5 left-2.5 z-20">
              <LiveSitePill
                href={project.link}
                label={lang === "fr" ? "Voir le site" : "Live Site"}
              />
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-3 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className={`text-xs font-semibold px-2 py-0.5 bg-linear-to-r ${gradientFor(project.domain)} bg-opacity-10 rounded-full inline-block capitalize w-fit text-slate-700 dark:text-slate-200`}>
            {project.domain}
          </span>
        </div>
        <h3 className="text-sm font-bold mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-slate-900 dark:text-white">
          {displayTitle}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-xs mb-2 line-clamp-2 flex-1">
          {displayDescription}
        </p>
        <div className="flex flex-wrap gap-1">
          {project.tags.slice(0, 3).map((t) => (
            <span key={t} className="text-[11px] px-2 py-0.5 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-transparent text-slate-600 dark:text-slate-300 rounded-full">
              {t}
            </span>
          ))}
        </div>
      </div>

      </motion.div>

      {/* Project Details Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 w-9 h-9 bg-black/60 hover:bg-black/80 border border-white/20 rounded-full flex items-center justify-center text-white transition z-20"
              aria-label="Close"
            >
              <span className="text-lg leading-none">×</span>
            </button>

            {/* Image Carousel */}
            {hasImages && (
              <div className="relative h-56 sm:h-80 bg-slate-100 dark:bg-slate-950 flex items-center justify-center overflow-hidden">
                <Image
                  src={getAssetPath(project.images![currentImageIndex])}
                  alt={`${project.title} - Image ${currentImageIndex + 1}`}
                  fill
                  className="object-contain"
                  priority={index === 0}
                />

                {totalImages > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/75 border border-white/20 rounded-full flex items-center justify-center text-white transition z-10"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/75 border border-white/20 rounded-full flex items-center justify-center text-white transition z-10"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-3 right-3 bg-black/65 px-2.5 py-1 rounded-full text-xs text-white">
                      {currentImageIndex + 1} / {totalImages}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Details */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 bg-linear-to-r ${gradientFor(project.domain)} bg-opacity-10 rounded-full capitalize text-slate-700 dark:text-slate-200`}>
                  {project.domain}
                </span>

                {project.link && (
                  <LiveSitePill
                    href={project.link}
                    label={lang === "fr" ? "Visiter le site" : "Visit Live Site"}
                    large
                  />
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                {displayTitle}
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {displayDescription}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}