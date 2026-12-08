"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  DollarSign,
  CheckCircle2,
  Phone,
  Clock,
  Upload,
  Send,
  AlertCircle,
  ClipboardCheck,
} from "lucide-react";
import { CareerJob } from "@/lib/careersData";

type Lang = "en" | "es";

export function CareerJobDetailClient({ job }: { job: CareerJob }) {
  const [lang, setLang] = useState<Lang>("en");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [languages, setLanguages] = useState<string[]>(["English", "Spanish / Español"]);
  const [b2bYears, setB2bYears] = useState("");
  const [signageExperience, setSignageExperience] = useState("");
  const [southFloridaContacts, setSouthFloridaContacts] = useState("");
  const [experience, setExperience] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const d = job[lang];
  const isEs = lang === "es";

  const toggleLanguage = (item: string) => {
    setLanguages((prev) =>
      prev.includes(item) ? prev.filter((l) => l !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim() || !phone.trim() || !email.trim() || !b2bYears || !signageExperience || !southFloridaContacts) {
      setError(isEs ? "Por favor completa todos los campos obligatorios." : "Please complete all required fields and screening questions.");
      return;
    }
    if (resume && resume.size > 5 * 1024 * 1024) {
      setError(isEs ? "El archivo debe pesar 5MB o menos." : "Resume file must be 5MB or smaller.");
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("fullName", fullName);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("position", job.positionValue);
      fd.append("city", city);
      fd.append("languages", languages.join(", "));
      fd.append("b2bYears", b2bYears);
      fd.append("signageExperience", signageExperience);
      fd.append("southFloridaContacts", southFloridaContacts);
      fd.append("experience", experience);
      if (resume) fd.append("resume", resume);

      const res = await fetch("/api/careers", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Error submitting application.");
      else setSubmitted(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-opensans">
      <section className="bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-[#00e5ff] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {isEs ? "Volver a Todas las Vacantes" : "Back to All Careers"}
            </Link>
            <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-1">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3.5 py-1 rounded-full text-xs font-bold font-poppins ${
                  lang === "en" ? "bg-[#ff2d78] text-white" : "text-slate-300"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-3.5 py-1 rounded-full text-xs font-bold font-poppins ${
                  lang === "es" ? "bg-[#00e5ff] text-slate-950" : "text-slate-300"
                }`}
              >
                Español
              </button>
            </div>
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#ff2d78]/20 text-[#ff2d78] border border-[#ff2d78]/30 font-poppins mb-3">
            {d.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black font-poppins tracking-tight mb-4">
            {d.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#ff2d78]" /> {d.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
              <DollarSign className="w-4 h-4" /> {d.comp}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h2 className="text-xl font-black font-poppins text-slate-900 mb-2">
              {isEs ? "Descripción del Puesto" : "Role Overview"}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{d.summary}</p>
          </div>

          <div>
            <h2 className="text-xl font-black font-poppins text-slate-900 mb-3">
              {isEs ? "Responsabilidades" : "Responsibilities"}
            </h2>
            <ul className="space-y-2">
              {d.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00b4d8] shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-black font-poppins text-slate-900 mb-3">
              {isEs ? "Requisitos" : "Requirements"}
            </h2>
            <ul className="space-y-2">
              {d.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#ff2d78] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-slate-950 text-white p-5 space-y-3 text-sm">
            <a href="tel:+13059671005" className="flex items-center gap-2.5 hover:text-[#00e5ff]">
              <Phone className="w-4 h-4 text-[#00e5ff]" />
              <span className="font-bold">(305) 967-1005</span>
            </a>
            <div className="flex items-center gap-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-[#ff2d78]" />
              <span>4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Mon–Sat: 10:00 AM – 7:00 PM | Sun: 11:00 AM – 5:00 PM</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black font-poppins text-slate-900 mb-1">
            {isEs ? "Aplicar a esta Vacante" : "Apply for This Position"}
          </h2>
          <p className="text-xs text-slate-500 mb-5">{d.title}</p>

          {submitted ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-black font-poppins text-emerald-900">
                {isEs ? "¡Solicitud Recibida!" : "Application Received!"}
              </h3>
              <p className="text-sm text-emerald-800">
                {isEs
                  ? "Gracias por aplicar a Nano Signs. Nuestro equipo te contactará pronto."
                  : "Thank you for applying to Nano Signs. Our team will contact you shortly."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isEs ? "Nombre Completo *" : "Full Name *"}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={isEs ? "Teléfono *" : "Phone Number *"}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEs ? "Correo *" : "Email Address *"}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={isEs ? "Ciudad / Área (Miami, Fort Lauderdale...)" : "City / Area (Miami, Fort Lauderdale...)"}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
              <div className="flex flex-wrap gap-3 text-xs text-slate-700">
                {["English", "Spanish / Español", "Other"].map((item) => (
                  <label key={item} className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={languages.includes(item)}
                      onChange={() => toggleLanguage(item)}
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#ff2d78]">
                  <ClipboardCheck className="w-4 h-4" />
                  <span>{isEs ? "Preguntas de Selección" : "Screening Questions"}</span>
                </div>
                <select required value={b2bYears} onChange={(e) => setB2bYears(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white">
                  <option value="">{isEs ? "1. Años de experiencia en ventas B2B *" : "1. Years of B2B sales experience *"}</option>
                  <option value="None / 0 years">None / 0 years</option>
                  <option value="Less than 1 year">Less than 1 year</option>
                  <option value="1–2 years">1–2 years</option>
                  <option value="3–5 years">3–5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
                <select required value={signageExperience} onChange={(e) => setSignageExperience(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white">
                  <option value="">{isEs ? "2. Experiencia en impresión, letreros o publicidad *" : "2. Experience selling printing, signage or advertising *"}</option>
                  <option value="Yes — Direct Signage & Printing Experience">Yes — Direct Signage &amp; Printing Experience</option>
                  <option value="Yes — Advertising / Media Sales">Yes — Advertising / Media Sales</option>
                  <option value="Yes — Hands-on Print Production / Sign Installation">Yes — Hands-on Print Production / Sign Installation</option>
                  <option value="No, but strong sales/trade background">No, but strong sales/trade background</option>
                </select>
                <select required value={southFloridaContacts} onChange={(e) => setSouthFloridaContacts(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white">
                  <option value="">{isEs ? "3. ¿Contactos comerciales en el Sur de Florida? *" : "3. Business contacts in South Florida? *"}</option>
                  <option value="Yes — Strong active B2B network (Miami to Pompano)">Yes — Strong active B2B network (Miami to Pompano)</option>
                  <option value="Yes — Some local business contacts">Yes — Some local business contacts</option>
                  <option value="No — Building from scratch">No — Building from scratch</option>
                </select>
              </div>

              <textarea
                rows={3}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder={isEs ? "Resumen de experiencia..." : "Brief experience summary..."}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />

              <label className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-xs text-slate-600 cursor-pointer hover:border-[#ff2d78]">
                <Upload className="w-4 h-4 text-[#ff2d78]" />
                <span>{resume ? resume.name : isEs ? "Subir CV (.pdf, .doc, .docx)" : "Upload Resume (.pdf, .doc, .docx)"}</span>
                <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files?.[0] || null)} className="hidden" />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#ff2d78] hover:bg-[#e02467] text-white font-black uppercase text-sm font-poppins flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {submitting ? (isEs ? "Enviando..." : "Submitting...") : isEs ? "Enviar Solicitud" : "Submit Application"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
