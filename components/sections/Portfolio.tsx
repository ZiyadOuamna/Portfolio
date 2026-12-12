"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { getAssetPath } from "@/lib/pathHelper";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

type FeaturedProject = {
  title: string;
  titleFr?: string;
  category: string;
  categoryFr?: string;
  description: string;
  descriptionFr?: string;
  tags: string[];
  images?: string[];
  gradient: string;
  link?: string;
};

const projects: FeaturedProject[] = [
  {
    title: "afrimetmaroc.ma — Metrology & Calibration Website",
    titleFr: "afrimetmaroc.ma — Site Métrologie & Étalonnage",
    category: "Development",
    categoryFr: "Développement",
    description: "End-to-end website built and deployed from scratch for Afrimet Maroc, including full UI/UX, multilingual support, and production hosting.",
    descriptionFr: "Site web complet conçu et déployé de A à Z pour Afrimet Maroc, incluant design UI/UX, support multilingue et hébergement en production.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://www.afrimetmaroc.ma",
    images: [
      "/projects/Development/afrimetmaroc/home.png",
      "/projects/Development/afrimetmaroc/engagements.png",
      "/projects/Development/afrimetmaroc/store.png",
    ],
    gradient: "from-indigo-500 to-blue-600",
  },
  { 
    title: "Cleaning Services Management Platform", 
    titleFr: "Plateforme de Gestion de Services de Nettoyage",
    category: "Development",
    categoryFr: "Développement",
    description: "Real-time analytics dashboard with AI-powered insights and predictive analytics.",
    descriptionFr: "Tableau de bord analytique en temps réel permettant de réserver, suivre et gérer des prestations de nettoyage facilement.", 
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
    ],
    gradient: "from-blue-500 to-cyan-600",
  },
  
  { title: "Digital Agency Landing Page For Mailing", 
    category: "development", 
    description: "A modern agency showcase with a dark theme featuring services, value propositions, and a conversion-focused interface.", 
    tags: ["Html", "Css"], 
    gradient: "from-indigo-500 to-blue-600",
    images: [
      "/projects/Development/W/1.png",
      "/projects/Development/W/2.png",
    ]
  },
  
  { title: "School Enrollment Management Platform", 
    category: "development", 
    description: "A centralized platform designed to simplify and automate student enrollment in schools, allowing users to manage applications, track admissions, and streamline the registration process efficiently.", 
    tags: ["html", "css", "javascript", "php", "mysql"],
    gradient: "from-purple-500 to-pink-600",

    images: [
      "/projects/Development/inscriptionenclic/form-inscription.jpeg",
      "/projects/Development/inscriptionenclic/home.jpeg",
      "/projects/Development/inscriptionenclic/connexion-alert.jpeg",
      "/projects/Development/inscriptionenclic/form-login.jpeg",
      "/projects/Development/inscriptionenclic/infos-deja-existe.jpeg",
    ]
  },
  {
    title: "Restaurant Menu Design",
    category: "Design",
    description: "Attractive and user-friendly menu design for a restaurant, highlighting various dishes with appealing visuals and organized layout.",
    tags: ["Illustrator"],
    gradient: "from-purple-500 to-pink-600",
    images: [
      "/projects/Design/Menu/travail final.png",
      "/projects/Design/Menu/le menu.png",
      "/projects/Design/Menu/ouverture de menu.png",
    ]
  },
  {
    title: "Logo and Banner for Designer Store",
    category: "Design",
    description: "Logo and banner design for an online store specializing in designer products, aiming to create a luxurious and appealing brand image.",
    tags: ["Illustrator", "Canva"],
    gradient: "from-purple-500 to-pink-600",
    images: [
      "/projects/Design/store design for designer/banniere.png",
      "/projects/Design/store design for designer/Logo.png",
    ]
  },
];

export default function Portfolio() {
  const { lang } = useLanguage();
  return (
    <section 
      id="portfolio" 
      className="relative bg-slate-50 dark:bg-slate-950 flex items-center justify-center py-8 md:py-0 md:min-h-screen transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col items-center w-full md:justify-center md:pt-20 md:pb-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-3 md:mb-4"
        >
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-1">
            {lang === "fr" ? "Projets à la Une" : "Featured Projects"}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs max-w-2xl mx-auto hidden md:block line-clamp-1">
            {lang === "fr"
              ? "Pour garder ce site léger et rapide, j'ai sélectionné quelques projets ci-dessous. L'objectif principal de ce portfolio est de présenter mes compétences techniques et ma créativité, bien que j'aie réalisé de nombreux autres projets."
              : "To keep this site lightweight and fast, I've only highlighted a select few projects below. The main goal of this portfolio is to showcase my technical skills and creativity as a developer, though I have worked on many more projects throughout my career."}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-3 md:mb-5 w-full">
          {projects.slice(0, 6).map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-1"
        >
          <Link href="/projects/" className="px-4 md:px-6 py-1.5 md:py-2 text-xs md:text-sm border-2 border-indigo-500 text-indigo-500 hover:text-white dark:text-indigo-400 dark:border-indigo-400 rounded-full font-semibold hover:bg-indigo-500 dark:hover:bg-indigo-500/10 transition-all duration-300">
            {lang === "fr" ? "Voir tous les projets" : "View All Projects"}
          </Link>
        </motion.div>
      </div>
    </section>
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

function ProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  const { lang } = useLanguage();
  const displayTitle = lang === "fr" && project.titleFr ? project.titleFr : project.title;
  const displayCategory = lang === "fr" && project.categoryFr ? project.categoryFr : project.category;
  const displayDescription = lang === "fr" && project.descriptionFr ? project.descriptionFr : project.description;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasImages = project.images && project.images.length > 0;
  const totalImages = hasImages ? project.images!.length : 0;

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

  const nextImageModal = () => {
    if (hasImages) {
      setCurrentImageIndex((prev) => (prev + 1) % totalImages);
    }
  };

  const prevImageModal = () => {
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
          bg-white dark:bg-slate-900/70
          border border-slate-200/80 dark:border-slate-800
          shadow-xs hover:shadow-xl hover:-translate-y-1
          hover:border-indigo-300/80 dark:hover:border-slate-700
          transition-all duration-300"
      >
        {/* Image */}
        <div className="relative h-32 md:h-28 lg:h-32 xl:h-36 bg-slate-100 dark:bg-slate-950 overflow-hidden">
        {hasImages ? (
          <>
            <motion.img
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={getAssetPath(project.images![currentImageIndex])}
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300" />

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
            <div className="absolute bottom-2 left-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
              <span className="text-[11px] font-medium text-white/90 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-300" />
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
                  className="opacity-0 group-hover:opacity-100 absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-slate-950/60 backdrop-blur-md border border-white/15 rounded-full flex items-center justify-center hover:bg-slate-900 transition-all duration-200 z-20"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="opacity-0 group-hover:opacity-100 absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-slate-950/60 backdrop-blur-md border border-white/15 rounded-full flex items-center justify-center hover:bg-slate-900 transition-all duration-200 z-20"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>

                {/* Image counter */}
                <div className="absolute top-2.5 right-2.5 bg-slate-950/65 px-2 py-0.5 rounded-full text-[10px] font-medium text-white/90 backdrop-blur-md border border-white/10">
                  {currentImageIndex + 1}/{totalImages}
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <div className={`w-full h-full bg-linear-to-br ${project.gradient}`} />
            <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
              {project.category}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-2.5 md:p-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className={`text-[11px] font-semibold px-2 py-0.5 bg-linear-to-r ${project.gradient} bg-opacity-10 rounded-full inline-block text-slate-700 dark:text-slate-200`}>
            {displayCategory}
          </span>
        </div>

        <h3 className="text-xs md:text-sm font-bold mb-0.5 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-slate-900 dark:text-white">
          {displayTitle}
        </h3>

        <p className="text-slate-600 dark:text-slate-400 text-[11px] md:text-xs mb-1.5 line-clamp-1">
          {displayDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2 py-0.5 
                bg-slate-100 dark:bg-slate-700/50 
                text-slate-600 dark:text-slate-300 
                border border-slate-200 dark:border-transparent
                rounded-full"
            >
              {tag}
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
                <motion.img
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  src={getAssetPath(project.images![currentImageIndex])}
                  alt={`${project.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain"
                />

                {totalImages > 1 && (
                  <>
                    <button
                      onClick={prevImageModal}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/75 border border-white/20 rounded-full flex items-center justify-center text-white transition z-10"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImageModal}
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
                <span className={`text-xs font-semibold px-2.5 py-1 bg-linear-to-r ${project.gradient} bg-opacity-10 rounded-full text-slate-700 dark:text-slate-200`}>
                  {displayCategory}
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
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-full"
                  >
                    {tag}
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