"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_khj6a9p";
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_3peukko";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "2EvTxHdmFfwQNsWn8";

export default function Contact() {
  const { lang } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const isDark = document.documentElement.classList.contains("dark");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          from_name: formData.name,
          email: formData.email,
          from_email: formData.email,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "ziyadouamna.service@gmail.com",
        },
        EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 5000);

      await Swal.fire({
        icon: "success",
        title: lang === "fr" ? "Message envoyé !" : "Message Sent!",
        text:
          lang === "fr"
            ? "Merci pour votre message. Je vous répondrai dans les plus brefs délais."
            : "Thank you for reaching out! I will get back to you soon.",
        confirmButtonText: "OK",
        confirmButtonColor: "#6366f1",
        background: isDark ? "#0f172a" : "#ffffff",
        color: isDark ? "#f8fafc" : "#0f172a",
        customClass: {
          popup: "rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl",
          confirmButton: "rounded-full px-6 py-2 font-semibold",
        },
      });
    } catch (error) {
      console.error("EmailJS send error:", error);
      setSubmitStatus("error");

      await Swal.fire({
        icon: "error",
        title: lang === "fr" ? "Échec de l'envoi" : "Failed to Send",
        text:
          lang === "fr"
            ? "Une erreur s'est produite lors de l'envoi. Veuillez réessayer ou me contacter directement par email."
            : "Something went wrong while sending your message. Please try again or email me directly.",
        confirmButtonText: "OK",
        confirmButtonColor: "#ec4899",
        background: isDark ? "#0f172a" : "#ffffff",
        color: isDark ? "#f8fafc" : "#0f172a",
        customClass: {
          popup: "rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl",
          confirmButton: "rounded-full px-6 py-2 font-semibold",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "ziyadouamna.service@gmail.com", href: "mailto:ziyadouamna.service@gmail.com" },
    { icon: Phone, label: lang === "fr" ? "Téléphone" : "Phone", value: "+212 7 13 79 90 26", href: "tel:+212713799026" },
    { icon: MapPin, label: lang === "fr" ? "Localisation" : "Location", value: lang === "fr" ? "Agadir, Souss-Massa, Maroc" : "Agadir, Souss-Massa, Morocco", href: null },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center p-0 m-0 relative overflow-hidden bg-slate-50 dark:bg-slate-900 w-full max-w-none px-4 md:px-8 lg:px-12 transition-colors duration-300"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500/5 dark:bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-slate-900 dark:text-white">
            {lang === "fr" ? (
              <>
                Construisons{" "}
                <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Quelque Chose d&apos;Incroyable
                </span>
              </>
            ) : (
              <>
                Let&apos;s Build{" "}
                <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Something Amazing
                </span>
              </>
            )}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-3xl mx-auto">
            {lang === "fr"
              ? "Vous avez un projet en tête ? Discutons de la façon dont nous pouvons concrétiser votre vision."
              : "Have a project in mind? Let's discuss how we can bring your vision to life."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-5 items-stretch">
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
                    {lang === "fr" ? "Votre Nom" : "Your Name"}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors text-slate-900 dark:text-white placeholder-slate-400"
                    placeholder={lang === "fr" ? "votre nom complet" : "your full name"}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
                    {lang === "fr" ? "Votre Email" : "Your Email"}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors text-slate-900 dark:text-white placeholder-slate-400"
                    placeholder="email@gmail.com"
                  />
                </div>
              </div>

              <div className="mt-8">
                <label htmlFor="subject" className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
                  {lang === "fr" ? "Sujet" : "Subject"}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors text-slate-900 dark:text-white placeholder-slate-400"
                  placeholder={lang === "fr" ? "Demande de projet" : "Project Inquiry"}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors text-slate-900 dark:text-white placeholder-slate-400 resize-none"
                  placeholder={lang === "fr" ? "Parlez-moi de votre projet..." : "Tell me about your project..."}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-linear-to-r from-indigo-500 to-pink-500 rounded-lg font-semibold text-white hover:shadow-xl hover:shadow-indigo-500/40 transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  lang === "fr" ? "Envoi..." : "Sending..."
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {lang === "fr" ? "Envoyer le message" : "Send Message"}
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-600 dark:text-green-400 text-center"
                >
                  {lang === "fr"
                    ? "Message envoyé avec succès ! Je vous répondrai bientôt."
                    : "Message sent successfully! I'll get back to you soon."}
                </motion.div>
              )}
              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 dark:text-red-400 text-center"
                >
                  {lang === "fr"
                    ? "Échec de l'envoi du message. Veuillez réessayer."
                    : "Failed to send message. Please try again."}
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Right: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full flex flex-col"
          >
            {/* Contact Details */}
            <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 rounded-2xl pt-6 pl-6 h-full flex flex-col mt-7 shadow-sm dark:shadow-none transition-colors duration-300">
              <h3 className="text-3xl font-bold mb-7 text-slate-900 dark:text-white">
                {lang === "fr" ? "Informations de Contact" : "Contact Information"}
              </h3>
              <div className="space-y-3.5">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-center gap-4 min-h-18">
                      <div className="w-12 h-12 bg-linear-to-br from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="leading-tight">
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{item.label}</p>
                        <p className="text-slate-800 dark:text-white font-semibold">{item.value}</p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block hover:bg-slate-50 dark:hover:bg-slate-700/30 p-3 rounded-lg transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label} className="p-3">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}