"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { getAssetPath } from "@/lib/pathHelper";
import { useState } from "react";

const projects = [
  { 
    title: "Cleaning Services Management Platform", 
    category: "Development",
    description: "Real-time analytics dashboard with AI-powered insights and predictive analytics.", 
    tags: ["React", "Laravel", "Tailwind CSS"],
    images: [
      "/projects/Development/C/heroC.jpeg",
      "/projects/Development/C/login.jpeg",
      "/projects/Development/C/signup.jpeg",
      "/projects/Development/C/how.jpeg",
      "/projects/Development/C/services.jpeg",
      "/projects/Development/C/bordfreelancer.jpeg",
      "/projects/Development/C/bordClient.jpeg",
      "/projects/Development/C/profile.jpeg",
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
    title: "Brand Identity for Organic Honey",
    category: "Design",
    description: "Comprehensive brand identity design for an organic honey business, including logo creation and packaging design to reflect the natural and pure qualities of the product.",
    tags: ["Illustrator"],
    gradient: "from-purple-500 to-pink-600",
    images: [
      "/projects/Design/brandMiel/LOGO POUR OUVERTURE.png",
      "/projects/Design/brandMiel/LOGO.png",
      "/projects/Design/brandMiel/emballage caroubie petite.png",
      "/projects/Design/brandMiel/emballage caroubie.png",
      "/projects/Design/brandMiel/Emballage citrone petite.png",
      "/projects/Design/brandMiel/Emballage citrone.png",
      "/projects/Design/brandMiel/emballage orange petite.png",
    ]
  },
  { 
    title: "Agency Home Page", 
    category: "Design", 
    description: "Modern and vibrant home page design for a digital marketing agency, showcasing services and client success stories.", 
    tags: ["Illustrator"], 
    gradient: "from-purple-500 to-pink-600",
    images: [
      "/projects/Design/homePage/imarketing.png",
    ]
  },
  { 
    title: "Sports Event Visual Identity", 
    category: "Design", 
    description: "Complete branding package for a football tournament including dynamic promotional posters, formal invitations, and appreciation certificates.", 
    tags: ["Illustrator"], 
    gradient: "from-purple-500 to-pink-600",
    images: [
      "/projects/Design/BTS/appreciation-1.png",
      "/projects/Design/BTS/tournament-vert.jpg",
      "/projects/Design/BTS/tournament-vert.png",
      "/projects/Design/BTS/tournament.png",
      "/projects/Design/BTS/invitation.png",
      "/projects/Design/BTS/appreciation-2.png",
    ]
  },
];

export default function Portfolio() {
  return (
    <section 
      id="portfolio" 
      className="relative bg-slate-50 dark:bg-slate-950 flex items-center justify-center py-8 md:py-12 md:min-h-screen transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col items-center w-full md:h-full md:justify-start md:pt-18 pb-12 md:pb-0">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4 md:mb-8"
        >
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm max-w-3xl mx-auto hidden md:block">
            To keep this site lightweight and fast, I've only highlighted a select few projects below. The main goal of this portfolio is to showcase my technical skills and creativity as a developer, though I have worked on many more projects throughout my career.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mb-4 md:mb-8 w-full">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-2 md:mt-4"
        >
          <Link href="/projects/" className="px-4 md:px-6 py-1.5 md:py-2 text-xs md:text-sm border-2 border-indigo-500 text-indigo-500 hover:text-white dark:text-indigo-400 dark:border-indigo-400 rounded-full font-semibold hover:bg-indigo-500 dark:hover:bg-indigo-500/10 transition-all duration-300">
            View All Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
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
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden 
        bg-white dark:bg-slate-800/50 
        border border-slate-200 dark:border-slate-700 
        shadow-sm dark:shadow-none
        hover:shadow-xl hover:border-indigo-200 dark:hover:border-slate-600
        transition-all duration-300"
    >
      {/* Image */}
      <div 
        className="relative h-32 md:h-48 bg-slate-100 dark:bg-slate-900 overflow-hidden cursor-pointer"
        onClick={() => hasImages && setIsModalOpen(true)}
      >
        {hasImages ? (
          <>
            <motion.img
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={getAssetPath(project.images![currentImageIndex])}
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition duration-300 group-hover:blur-sm"
            />
            <div className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-10 dark:opacity-30 mix-blend-overlay`} />

            {/* Hover hint */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
              <div className="px-3 py-1.5 text-xs md:text-sm bg-black/70 text-white rounded-full border border-white/20 shadow-lg">
                Click to see the project
              </div>
            </div>

            {/* Navigation buttons */}
            {totalImages > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300 z-10"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4 text-white drop-shadow-md" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300 z-10"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4 text-white drop-shadow-md" />
                </button>

                {/* Image counter */}
                <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded-full text-xs text-white backdrop-blur-sm">
                  {currentImageIndex + 1} / {totalImages}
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
      <div className="p-3 md:p-3">
        <span className={`text-xs font-semibold px-2 py-0.5 bg-linear-to-r ${project.gradient} bg-opacity-10 rounded-full inline-block mb-2 text-slate-700 dark:text-slate-200`}>
          {project.category}
        </span>

        <h3 className="text-xs md:text-sm font-bold mb-1 md:mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="text-slate-600 dark:text-slate-400 text-xs mb-1 md:mb-2 line-clamp-2">
          {project.description}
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

      {/* Modal pour voir l'image en grand */}
      {isModalOpen && hasImages && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="relative max-w-6xl w-full h-full flex items-center justify-center">
            {/* Image */}
            <motion.img
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={getAssetPath(project.images![currentImageIndex])}
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Navigation buttons */}
            {totalImages > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImageModal();
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300 z-10"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImageModal();
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300 z-10"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}

            {/* Image counter */}
            <div className="absolute top-4 right-4 bg-black/60 px-3 py-2 rounded-full text-sm text-white backdrop-blur-sm">
              {currentImageIndex + 1} / {totalImages}
            </div>

            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300"
              aria-label="Close"
            >
              <span className="text-white text-xl">×</span>
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}