"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  DollarSign,
  Upload,
  Send,
  Sparkles,
  AlertCircle,
  ClipboardCheck,
} from "lucide-react";

type Lang = "en" | "es";

const COPY = {
  en: {
    badge: "NOW HIRING — MIAMI TO POMPANO BEACH",
    heroTitle: "Join the Nano Signs Team — Grow With South Florida's Custom Signage & Printing Leader",
    heroSub:
      "Operating from our Fort Lauderdale production hub (4567 Powerline Rd), we manufacture custom LED neon signs, wide-format printing, and storefront signage for fast-growing businesses from Miami to Pompano Beach and all of South Florida.",
    applyNow: "Apply Now",
    viewPositions: "View Open Positions",
    positionsTitle: "Open Positions (4 Roles)",
    positionsSub: "Filter by role and apply directly below.",
    tabs: ["All Roles", "Sales Rep", "Independent Agent", "Print Production", "Sign Installer"],
    positions: [
      {
        id: "sales-rep",
        slug: "printing-signage-sales-representative",
        tabIndex: 1,
        badge: "Full-Time / Part-Time",
        title: "Printing & Signage Sales Representative",
        value: "Printing & Signage Sales Representative",
        location: "Miami to Pompano Beach & All of South Florida (Hybrid: Fort Lauderdale office + local B2B field sales)",
        comp: "Competitive Base Pay + Uncapped Tiered Commission + Monthly Bonuses",
        role: "Handle inbound leads, prospect local B2B accounts (restaurants, retail storefronts, events, real estate, contractors), prepare quotes for custom LED neon signs, ACM signs, banners, and vehicle/storefront graphics, and close deals.",
        highlights: [
          "Warm inbound leads + local B2B field sales territory",
          "Uncapped tiered commission on closed sales",
          "Monthly performance bonuses & bilingual advantage",
        ],
      },
      {
        id: "independent-agent",
        slug: "independent-sales-agent",
        tabIndex: 2,
        badge: "1099 / Commission-Only Partner",
        title: "Independent Sales Agent",
        value: "Independent Sales Agent",
        location: "Miami to Pompano Beach, All of South Florida, or Remote",
        comp: "High-Margin Uncapped Commission + Fast Payouts Upon Client Payment",
        role: "Flexible independent partner role. Leverage your existing South Florida business network or prospect on your own schedule; Nano Signs handles all graphic design, printing, fabrication, and delivery.",
        highlights: [
          "High-margin uncapped commission per closed order",
          "Fast payouts upon client payment",
          "Full in-house design, printing, fabrication & delivery",
        ],
      },
      {
        id: "print-production",
        slug: "sign-print-production-specialist",
        tabIndex: 3,
        badge: "Experienced — On-Site",
        title: "Sign & Print Production Specialist",
        value: "Sign & Print Production Specialist",
        location: "On-site at 4567 Powerline Rd, Fort Lauderdale, FL",
        comp: "Competitive Hourly / Salary Rate Based on Experience + Overtime",
        role: "Operate wide-format commercial printers (roll-to-roll/flatbed), laminators, plotters, and CNC/laser fabrication tools; handle print file prep (RIP software), vinyl weeding/mounting, ACM sign assembly, and quality control.",
        highlights: [
          "Wide-format printers, laminators, plotters & CNC/laser tools",
          "RIP software prep, vinyl weeding/mounting & ACM assembly",
          "Overtime opportunities in a fast-paced Fort Lauderdale shop",
        ],
      },
      {
        id: "sign-installer",
        slug: "sign-installer",
        tabIndex: 4,
        badge: "Field Installation Technician",
        title: "Sign Installer",
        value: "Sign Installer",
        location: "Field installations across South Florida (Miami, Hollywood, Fort Lauderdale, Pompano Beach, Boca Raton)",
        comp: "Competitive Hourly Rate or Per-Job Installation Pay",
        role: "Perform safe, clean on-site installations of storefront ACM/channel signs, LED neon signs, window/wall vinyl graphics, dimensional lettering, and event displays; comfortable working with ladders/lifts and basic electrical/mounting hardware.",
        highlights: [
          "Storefront ACM/channel signs, LED neon & dimensional lettering",
          "Window/wall vinyl graphics & event display installations",
          "Pay based on experience, tools & driver's license status",
        ],
      },
    ],
    compTitle: "Compensation & Perks Breakdown",
    compSub: "Transparent pay structures across sales, production, and installation.",
    compHeaders: ["Role", "Pay Structure", "Location / Schedule", "Key Perks"],
    compRows: [
      ["Printing & Signage Sales Rep", "Base Pay + Uncapped Tiered Commission", "Fort Lauderdale + South FL Field", "Inbound Leads + Monthly Bonuses"],
      ["Independent Sales Agent (1099)", "High-Margin Uncapped Commission", "South FL or Remote (Flexible)", "Fast Payouts + Full In-House Production"],
      ["Sign & Print Production Specialist", "Competitive Hourly / Salary", "On-site: 4567 Powerline Rd, FTL", "Overtime + Modern CNC/Print Equipment"],
      ["Sign Installer", "Competitive Hourly or Per-Job Pay", "Field: Miami to Boca Raton", "Steady Commercial & Storefront Projects"],
    ],
    formTitle: "Apply & Complete Screening",
    formSub: "Fill out your details and screening questions below. Our Fort Lauderdale hiring team reviews every application.",
    fullName: "Full Name *",
    fullNamePh: "John Doe",
    phone: "Phone Number *",
    phonePh: "(305) 555-0199",
    email: "Email Address *",
    emailPh: "you@example.com",
    position: "Position Applying For *",
    posOptions: [
      "Printing & Signage Sales Representative",
      "Independent Sales Agent",
      "Sign & Print Production Specialist",
      "Sign Installer",
    ],
    city: "City / Area",
    cityPh: "Miami, Hollywood, Fort Lauderdale, Pompano Beach...",
    languages: "Languages Spoken",
    langOptions: ["English", "Spanish / Español", "Other"],
    screeningTitle: "Applicant Screening Questions",
    q1Label: "1. How many years of B2B sales experience do you have? *",
    q1Options: ["None / 0 years", "Less than 1 year", "1–2 years", "3–5 years", "5+ years"],
    q2Label: "2. Do you have experience selling printing, signage or advertising products? *",
    q2Options: [
      "Yes — Direct Signage & Printing Experience",
      "Yes — Advertising / Media Sales",
      "Yes — Hands-on Print Production / Sign Installation",
      "No, but strong sales/trade background",
    ],
    q3Label: "3. Do you already have business contacts in South Florida? *",
    q3Options: [
      "Yes — Strong active B2B network (Miami to Pompano)",
      "Yes — Some local business contacts",
      "No — Building from scratch",
    ],
    selectPlaceholder: "Select an option...",
    experience: "Brief Experience Summary / Notes",
    experiencePh: "Tell us about your sales, print production, or sign installation experience...",
    resume: "Resume / CV Upload (.pdf, .doc, .docx up to 5MB)",
    chooseFile: "Choose Resume File",
    submit: "Submit Application",
    submitting: "Submitting...",
    successTitle: "Application Received!",
    successMsg: "Thank you for applying to Nano Signs. Our Fort Lauderdale team will review your application and contact you shortly.",
    errRequired: "Please complete all required fields and screening questions.",
    errFileSize: "Resume file must be 5MB or smaller.",
    contactTitle: "Direct Hiring Contact & Workshop",
    contactSub: "Questions about any role? Call or visit our Fort Lauderdale production hub.",
    hoursLabel: "Shop Hours",
    hoursValue: "Mon–Sat: 10:00 AM – 7:00 PM | Sun: 11:00 AM – 5:00 PM",
  },
  es: {
    badge: "CONTRATANDO — MIAMI A POMPANO BEACH",
    heroTitle: "Únete al Equipo de Nano Signs — Crece con el Líder en Letreros e Impresión del Sur de Florida",
    heroSub:
      "Desde nuestro centro de producción en Fort Lauderdale (4567 Powerline Rd), fabricamos letreros de neón LED personalizados, impresión de gran formato y rotulación comercial para negocios desde Miami hasta Pompano Beach y todo el Sur de Florida.",
    applyNow: "Aplicar Ahora",
    viewPositions: "Ver Vacantes",
    positionsTitle: "Posiciones Disponibles (4 Vacantes)",
    positionsSub: "Filtra por puesto y aplica directamente abajo.",
    tabs: ["Todas", "Ventas", "Agente 1099", "Producción", "Instalador"],
    positions: [
      {
        id: "sales-rep",
        slug: "printing-signage-sales-representative",
        tabIndex: 1,
        badge: "Tiempo Completo / Medio Tiempo",
        title: "Representante de Ventas de Impresión y Letreros",
        value: "Printing & Signage Sales Representative",
        location: "Miami a Pompano Beach y Todo el Sur de Florida (Híbrido: oficina en Fort Lauderdale + ventas B2B en campo)",
        comp: "Salario Base Competitivo + Comisión Escalonada Sin Límite + Bonos Mensuales",
        role: "Atender clientes entrantes, prospectar cuentas B2B locales (restaurantes, tiendas, eventos, bienes raíces, contratistas), preparar cotizaciones de letreros neón LED, ACM, banners y rotulación vehicular/fachadas, y cerrar ventas.",
        highlights: [
          "Leads entrantes + territorio de ventas B2B en campo",
          "Comisión escalonada sin límite por ventas cerradas",
          "Bonos mensuales por desempeño y ventaja bilingüe",
        ],
      },
      {
        id: "independent-agent",
        slug: "independent-sales-agent",
        tabIndex: 2,
        badge: "Socio 1099 / Solo Comisión",
        title: "Agente de Ventas Independiente",
        value: "Independent Sales Agent",
        location: "Miami a Pompano Beach, Todo el Sur de Florida o Remoto",
        comp: "Comisión Alta Sin Límite + Pagos Rápidos al Cobrar al Cliente",
        role: "Rol flexible de socio independiente. Aprovecha tu red de contactos comerciales en el Sur de Florida o prospecta en tu propio horario; Nano Signs se encarga de todo el diseño gráfico, impresión, fabricación y entrega.",
        highlights: [
          "Comisión de alto margen sin tope por cada orden cerrada",
          "Pagos rápidos al recibir el pago del cliente",
          "Diseño, impresión, fabricación y entrega en casa",
        ],
      },
      {
        id: "print-production",
        slug: "sign-print-production-specialist",
        tabIndex: 3,
        badge: "Con Experiencia — Presencial",
        title: "Especialista en Producción de Letreros e Impresión",
        value: "Sign & Print Production Specialist",
        location: "Presencial en 4567 Powerline Rd, Fort Lauderdale, FL",
        comp: "Pago Competitivo por Hora / Salario Según Experiencia + Horas Extra",
        role: "Operar impresoras comerciales de gran formato (rollo a rollo / cama plana), laminadoras, plotters y herramientas CNC/láser; preparación de archivos (software RIP), depilado y montaje de vinilo, ensamblaje de letreros ACM y control de calidad.",
        highlights: [
          "Impresoras de gran formato, laminadoras, plotters y CNC/láser",
          "Software RIP, montaje de vinilo y ensamblaje de letreros ACM",
          "Oportunidad de horas extra en taller activo de Fort Lauderdale",
        ],
      },
      {
        id: "sign-installer",
        slug: "sign-installer",
        tabIndex: 4,
        badge: "Técnico de Instalación en Campo",
        title: "Instalador de Letreros (Sign Installer)",
        value: "Sign Installer",
        location: "Instalaciones en el Sur de Florida (Miami, Hollywood, Fort Lauderdale, Pompano Beach, Boca Raton)",
        comp: "Tarifa Competitiva por Hora o Pago por Instalación",
        role: "Realizar instalaciones seguras y limpias de letreros ACM/channel letters en fachadas, letreros neón LED, gráficos de vinilo en ventanas/paredes, letras dimensionales y exhibidores; cómodo usando escaleras/elevadores y montaje básico.",
        highlights: [
          "Letreros ACM/channel letters, neón LED y letras dimensionales",
          "Gráficos de vinilo en ventanas/paredes y exhibidores",
          "Pago según experiencia, herramientas y licencia de conducir",
        ],
      },
    ],
    compTitle: "Desglose de Compensación y Beneficios",
    compSub: "Estructuras de pago transparentes en ventas, producción e instalación.",
    compHeaders: ["Puesto", "Estructura de Pago", "Ubicación / Horario", "Beneficios Clave"],
    compRows: [
      ["Representante de Ventas", "Base + Comisión Escalonada Sin Límite", "Fort Lauderdale + Campo Sur FL", "Leads Entrantes + Bonos Mensuales"],
      ["Agente Independiente (1099)", "Comisión Alta Sin Límite", "Sur FL o Remoto (Flexible)", "Pagos Rápidos + Producción Propia"],
      ["Especialista en Producción", "Pago Competitivo por Hora / Salario", "Presencial: 4567 Powerline Rd", "Horas Extra + Equipos CNC/Impresión"],
      ["Instalador de Letreros", "Pago por Hora o por Trabajo", "Campo: Miami a Boca Raton", "Proyectos Comerciales Constantes"],
    ],
    formTitle: "Aplica y Completa las Preguntas",
    formSub: "Completa tus datos y preguntas de selección abajo. Nuestro equipo en Fort Lauderdale revisa cada solicitud.",
    fullName: "Nombre Completo *",
    fullNamePh: "Juan Pérez",
    phone: "Número de Teléfono *",
    phonePh: "(305) 555-0199",
    email: "Correo Electrónico *",
    emailPh: "tu@correo.com",
    position: "Posición a la que Aplicas *",
    posOptions: [
      "Printing & Signage Sales Representative",
      "Independent Sales Agent",
      "Sign & Print Production Specialist",
      "Sign Installer",
    ],
    city: "Ciudad / Área",
    cityPh: "Miami, Hollywood, Fort Lauderdale, Pompano Beach...",
    languages: "Idiomas que Hablas",
    langOptions: ["English", "Spanish / Español", "Other"],
    screeningTitle: "Preguntas de Selección",
    q1Label: "1. ¿Cuántos años de experiencia tienes en ventas B2B? *",
    q1Options: ["None / 0 years", "Less than 1 year", "1–2 years", "3–5 years", "5+ years"],
    q2Label: "2. ¿Tienes experiencia vendiendo productos de impresión, letreros (signage) o publicidad? *",
    q2Options: [
      "Yes — Direct Signage & Printing Experience",
      "Yes — Advertising / Media Sales",
      "Yes — Hands-on Print Production / Sign Installation",
      "No, but strong sales/trade background",
    ],
    q3Label: "3. ¿Ya cuentas con contactos comerciales o cartera de clientes en el Sur de Florida? *",
    q3Options: [
      "Yes — Strong active B2B network (Miami to Pompano)",
      "Yes — Some local business contacts",
      "No — Building from scratch",
    ],
    selectPlaceholder: "Selecciona una opción...",
    experience: "Breve Resumen de Experiencia / Notas",
    experiencePh: "Cuéntanos sobre tu experiencia en ventas, producción de impresión o instalación...",
    resume: "Subir Currículum / CV (.pdf, .doc, .docx hasta 5MB)",
    chooseFile: "Seleccionar Archivo",
    submit: "Enviar Solicitud",
    submitting: "Enviando...",
    successTitle: "¡Solicitud Recibida!",
    successMsg: "Gracias por aplicar a Nano Signs. Nuestro equipo en Fort Lauderdale revisará tu solicitud y te contactará pronto.",
    errRequired: "Por favor completa todos los campos obligatorios y las preguntas de selección.",
    errFileSize: "El archivo del currículum debe pesar 5MB o menos.",
    contactTitle: "Contacto Directo y Taller",
    contactSub: "¿Preguntas sobre una vacante? Llámanos o visita nuestro taller en Fort Lauderdale.",
    hoursLabel: "Horario de Atención",
    hoursValue: "Lun–Sáb: 10:00 AM – 7:00 PM | Dom: 11:00 AM – 5:00 PM",
  },
};

export function CareersClient() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeTab, setActiveTab] = useState<number>(0);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("Printing & Signage Sales Representative");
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

  const t = COPY[lang];
  const visiblePositions =
    activeTab === 0 ? t.positions : t.positions.filter((p) => p.tabIndex === activeTab);

  const toggleLanguage = (item: string) => {
    setLanguages((prev) =>
      prev.includes(item) ? prev.filter((l) => l !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !position ||
      !b2bYears ||
      !signageExperience ||
      !southFloridaContacts
    ) {
      setError(t.errRequired);
      return;
    }

    if (resume && resume.size > 5 * 1024 * 1024) {
      setError(t.errFileSize);
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("fullName", fullName);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("position", position);
      fd.append("city", city);
      fd.append("languages", languages.join(", "));
      fd.append("b2bYears", b2bYears);
      fd.append("signageExperience", signageExperience);
      fd.append("southFloridaContacts", southFloridaContacts);
      fd.append("experience", experience);
      if (resume) fd.append("resume", resume);

      const res = await fetch("/api/careers", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Error submitting application.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-opensans">
      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#ff2d7822,transparent_50%),radial-gradient(ellipse_at_bottom_left,#00e5ff22,transparent_50%)] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          {/* Language Toggle */}
          <div className="flex justify-end mb-6">
            <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-1">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold font-poppins transition-all ${
                  lang === "en" ? "bg-[#ff2d78] text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold font-poppins transition-all ${
                  lang === "es" ? "bg-[#00e5ff] text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >
                Español
              </button>
            </div>
          </div>

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#ff2d78]/15 text-[#ff2d78] border border-[#ff2d78]/30 uppercase tracking-widest font-poppins">
              <Sparkles className="w-3.5 h-3.5" /> {t.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-poppins tracking-tight leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {t.heroSub}
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href="#apply-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#ff2d78] hover:bg-[#e02467] text-white font-black uppercase tracking-wider rounded-xl text-sm font-poppins transition-all"
              >
                <Briefcase className="w-4 h-4" /> {t.applyNow}
              </a>
              <a
                href="#open-positions"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black uppercase tracking-wider rounded-xl text-sm font-poppins transition-all"
              >
                {t.viewPositions}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── OPEN POSITIONS (4 ROLES) ─────────────────────────────── */}
      <section id="open-positions" className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-black font-poppins text-slate-900">
            {t.positionsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">{t.positionsSub}</p>
        </div>

        {/* Filterable Role Tabs */}
        <div className="flex justify-center gap-2.5 mb-8 flex-wrap">
          {t.tabs.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-xl font-bold text-xs sm:text-sm font-poppins transition-all ${
                activeTab === idx
                  ? "bg-slate-950 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visiblePositions.map((pos) => (
            <div
              key={pos.id}
              className="rounded-2xl border-2 border-slate-200 hover:border-[#ff2d78] bg-white p-6 sm:p-8 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#ff2d78]/10 text-[#ff2d78] font-poppins mb-3">
                  {pos.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-poppins text-slate-900 mb-2">
                  {pos.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 flex items-start gap-1.5 mb-3">
                  <MapPin className="w-4 h-4 text-[#ff2d78] shrink-0 mt-0.5" />
                  <span>{pos.location}</span>
                </p>
                <p className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mb-4 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 shrink-0" />
                  <span>{pos.comp}</span>
                </p>
                <p className="text-sm text-slate-700 leading-relaxed mb-5">{pos.role}</p>
                <ul className="space-y-2 mb-6">
                  {pos.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#00b4d8] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2.5">
                <Link
                  href={`/careers/${pos.slug}`}
                  className="flex-1 inline-flex items-center justify-center py-3 rounded-xl bg-slate-950 hover:bg-[#ff2d78] text-white font-bold text-sm font-poppins transition-colors"
                >
                  {lang === "es" ? "Ver Vacante y Aplicar →" : "View Role & Apply →"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── COMPENSATION & PERKS BREAKDOWN ───────────────────────── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-black font-poppins text-slate-900">
              {t.compTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.compSub}</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-950 text-white font-poppins">
                  {t.compHeaders.map((h) => (
                    <th key={h} className="p-4 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {t.compRows.map((row) => (
                  <tr key={row[0]} className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-900">{row[0]}</td>
                    <td className="p-4 text-slate-700">{row[1]}</td>
                    <td className="p-4 text-slate-700">{row[2]}</td>
                    <td className="p-4 text-slate-700">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── APPLICATION & SCREENING FORM + CONTACT CARD ──────────── */}
      <section id="apply-form" className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-black font-poppins text-slate-900">{t.formTitle}</h2>
            <p className="text-sm text-slate-600 mt-1 mb-6">{t.formSub}</p>

            {submitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-black font-poppins text-emerald-900">{t.successTitle}</h3>
                <p className="text-sm text-emerald-800">{t.successMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs sm:text-sm text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.fullName}</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.fullNamePh}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff2d78] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.phone}</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.phonePh}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff2d78] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.email}</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPh}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff2d78] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.position}</label>
                    <select
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#ff2d78] focus:outline-none"
                    >
                      {t.posOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.city}</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={t.cityPh}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff2d78] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">{t.languages}</label>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {t.langOptions.map((item) => (
                        <label key={item} className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={languages.includes(item)}
                            onChange={() => toggleLanguage(item)}
                            className="rounded border-slate-300 text-[#ff2d78] focus:ring-[#ff2d78]"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Highlighted Screening Questions */}
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3.5">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d78] font-poppins">
                    <ClipboardCheck className="w-4 h-4" />
                    <span>{t.screeningTitle}</span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">{t.q1Label}</label>
                    <select
                      required
                      value={b2bYears}
                      onChange={(e) => setB2bYears(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#ff2d78] focus:outline-none"
                    >
                      <option value="">{t.selectPlaceholder}</option>
                      {t.q1Options.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">{t.q2Label}</label>
                    <select
                      required
                      value={signageExperience}
                      onChange={(e) => setSignageExperience(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#ff2d78] focus:outline-none"
                    >
                      <option value="">{t.selectPlaceholder}</option>
                      {t.q2Options.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">{t.q3Label}</label>
                    <select
                      required
                      value={southFloridaContacts}
                      onChange={(e) => setSouthFloridaContacts(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#ff2d78] focus:outline-none"
                    >
                      <option value="">{t.selectPlaceholder}</option>
                      {t.q3Options.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.experience}</label>
                  <textarea
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder={t.experiencePh}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff2d78] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.resume}</label>
                  <label className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-600 cursor-pointer hover:border-[#ff2d78]">
                    <Upload className="w-4 h-4 text-[#ff2d78]" />
                    <span>{resume ? resume.name : t.chooseFile}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResume(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#ff2d78] hover:bg-[#e02467] disabled:opacity-60 text-white font-black uppercase tracking-wider text-sm font-poppins flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? t.submitting : t.submit}
                </button>
              </form>
            )}
          </div>

          {/* Direct Company Contact & Workshop Card */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-950 text-white p-6 sm:p-8 space-y-5">
            <h3 className="text-xl font-black font-poppins">{t.contactTitle}</h3>
            <p className="text-sm text-slate-300">{t.contactSub}</p>

            <div className="space-y-4 pt-2 text-sm">
              <a
                href="tel:+13059671005"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#00e5ff] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#00e5ff] shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <p className="font-bold text-white">(305) 967-1005</p>
                </div>
              </a>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <MapPin className="w-5 h-5 text-[#ff2d78] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">Workshop Address</p>
                  <p className="font-bold text-white">4567 Powerline Rd, Fort Lauderdale, FL 33309</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">{t.hoursLabel}</p>
                  <p className="font-bold text-white">{t.hoursValue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
