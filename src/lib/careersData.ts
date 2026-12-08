export interface CareerJob {
  slug: string;
  positionValue: string;
  employmentType: string | string[];
  baseSalary: {
    minValue: number;
    maxValue: number;
    unitText: "HOUR" | "YEAR";
  };
  en: {
    badge: string;
    title: string;
    location: string;
    comp: string;
    summary: string;
    responsibilities: string[];
    requirements: string[];
  };
  es: {
    badge: string;
    title: string;
    location: string;
    comp: string;
    summary: string;
    responsibilities: string[];
    requirements: string[];
  };
}

export const CAREER_JOBS: CareerJob[] = [
  {
    slug: "printing-signage-sales-representative",
    positionValue: "Printing & Signage Sales Representative",
    employmentType: ["FULL_TIME", "PART_TIME"],
    baseSalary: { minValue: 18, maxValue: 45, unitText: "HOUR" },
    en: {
      badge: "Full-Time / Part-Time",
      title: "Printing & Signage Sales Representative",
      location: "4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309 (Hybrid + South FL Field)",
      comp: "Competitive Base Pay ($18–$45/hr) + Uncapped Tiered Commission + Monthly Bonuses",
      summary:
        "Handle inbound leads, prospect local B2B accounts (restaurants, retail storefronts, events, real estate, contractors), prepare quotes for custom LED neon signs, ACM signs, banners, and vehicle/storefront graphics, and close deals across Miami to Pompano Beach.",
      responsibilities: [
        "Respond to inbound quote requests from Google Ads, website, and walk-in clients",
        "Prospect and close B2B accounts across Broward & Miami-Dade",
        "Prepare accurate quotes for custom LED neon signs, ACM panels, banners, and storefront graphics",
        "Coordinate with our in-house design and production team for fast turnaround",
      ],
      requirements: [
        "1+ year of B2B sales or customer-facing quoting experience preferred",
        "Strong communication skills in English (Spanish bilingual is a strong plus)",
        "Valid driver's license and reliable transportation for local client visits",
      ],
    },
    es: {
      badge: "Tiempo Completo / Medio Tiempo",
      title: "Representante de Ventas de Impresión y Letreros",
      location: "4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309 (Híbrido + Campo)",
      comp: "Salario Base Competitivo ($18–$45/hr) + Comisión Sin Límite + Bonos Mensuales",
      summary:
        "Atender clientes entrantes, prospectar cuentas B2B locales (restaurantes, tiendas, eventos, bienes raíces, contratistas), preparar cotizaciones de letreros neón LED, ACM, banners y rotulación vehicular/fachadas.",
      responsibilities: [
        "Responder solicitudes de cotización de Google Ads, sitio web y clientes en tienda",
        "Prospectar y cerrar cuentas B2B en Broward y Miami-Dade",
        "Preparar cotizaciones de letreros neón LED, paneles ACM, banners y gráficos",
        "Coordinar con nuestro equipo interno de diseño y producción",
      ],
      requirements: [
        "1+ año de experiencia en ventas B2B o cotizaciones preferido",
        "Excelente comunicación en inglés (bilingüe español es una gran ventaja)",
        "Licencia de conducir vigente y transporte confiable",
      ],
    },
  },
  {
    slug: "sign-print-production-specialist",
    positionValue: "Sign & Print Production Specialist",
    employmentType: "FULL_TIME",
    baseSalary: { minValue: 20, maxValue: 35, unitText: "HOUR" },
    en: {
      badge: "Experienced — On-Site",
      title: "Sign & Print Production Specialist",
      location: "On-site at 4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309",
      comp: "$20–$35/hr Based on Hands-On Experience + Overtime Opportunities",
      summary:
        "Operate wide-format commercial printers (roll-to-roll/flatbed), laminators, plotters, and CNC/laser fabrication tools; handle print file prep (RIP software), vinyl weeding/mounting, ACM sign assembly, and quality control.",
      responsibilities: [
        "Operate wide-format roll-to-roll/flatbed printers, laminators, and vinyl plotters",
        "Prepare print-ready files using RIP software and color-manage output",
        "Perform vinyl weeding, masking, mounting on ACM/PVC/acrylic, and finishing",
        "Inspect finished signs and banners for quality control before pickup or installation",
      ],
      requirements: [
        "Hands-on experience in a commercial sign shop or wide-format print shop",
        "Familiarity with RIP software (Onyx/Flexi/VersaWorks) and vector files (AI/PDF)",
        "Ability to work on-site in Oakland Park / Fort Lauderdale, FL",
      ],
    },
    es: {
      badge: "Con Experiencia — Presencial",
      title: "Especialista en Producción de Letreros e Impresión",
      location: "Presencial en 4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309",
      comp: "$20–$35/hr Según Experiencia + Oportunidad de Horas Extra",
      summary:
        "Operar impresoras comerciales de gran formato (rollo a rollo / cama plana), laminadoras, plotters y herramientas CNC/láser; preparación de archivos (software RIP), depilado y montaje de vinilo, ensamblaje de letreros ACM y control de calidad.",
      responsibilities: [
        "Operar impresoras de gran formato, laminadoras y plotters de corte",
        "Preparar archivos de impresión con software RIP",
        "Depilar, laminar y montar vinilo sobre ACM, PVC y acrílico",
        "Realizar control de calidad antes de entrega o instalación",
      ],
      requirements: [
        "Experiencia práctica en taller de letreros o imprenta de gran formato",
        "Conocimiento de software RIP y archivos vectoriales (AI/PDF)",
        "Disponibilidad presencial en Oakland Park / Fort Lauderdale, FL",
      ],
    },
  },
  {
    slug: "sign-installer",
    positionValue: "Sign Installer",
    employmentType: ["FULL_TIME", "CONTRACTOR"],
    baseSalary: { minValue: 22, maxValue: 40, unitText: "HOUR" },
    en: {
      badge: "Field Installation Technician",
      title: "Sign Installer",
      location: "4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309 (Field: Miami to Boca Raton)",
      comp: "$22–$40/hr or Per-Job Installation Pay Based on Experience & Tools",
      summary:
        "Perform safe, clean on-site installations of storefront ACM/channel signs, LED neon signs, window/wall vinyl graphics, dimensional lettering, and event displays across South Florida.",
      responsibilities: [
        "Install storefront ACM panels, channel letters, and illuminated LED signs",
        "Apply perforated window vinyl, frosted film, and wall murals cleanly",
        "Mount dimensional acrylic/metal lettering and directional signage",
        "Maintain safe ladder/lift practices and clean job sites",
      ],
      requirements: [
        "Prior commercial sign installation or construction/mounting experience",
        "Comfortable working with ladders, drills, anchors, and basic electrical connections",
        "Valid Florida driver's license and clean driving record",
      ],
    },
    es: {
      badge: "Técnico de Instalación en Campo",
      title: "Instalador de Letreros (Sign Installer)",
      location: "4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309 (Campo: Miami a Boca Raton)",
      comp: "$22–$40/hr o Pago por Trabajo Según Experiencia y Herramientas",
      summary:
        "Realizar instalaciones seguras y limpias de letreros ACM/channel letters en fachadas, letreros neón LED, gráficos de vinilo en ventanas/paredes, letras dimensionales y exhibidores en el Sur de Florida.",
      responsibilities: [
        "Instalar paneles ACM, channel letters y letreros LED iluminados",
        "Aplicar vinilo microperforado, esmerilado y murales en pared",
        "Montar letras dimensionales de acrílico/metal y señalización",
        "Mantener prácticas seguras con escaleras y herramientas",
      ],
      requirements: [
        "Experiencia previa instalando letreros comerciales o montaje",
        "Comodidad usando escaleras, taladros y conexiones eléctricas básicas",
        "Licencia de conducir de Florida vigente",
      ],
    },
  },
  {
    slug: "independent-sales-agent",
    positionValue: "Independent Sales Agent",
    employmentType: "CONTRACTOR",
    baseSalary: { minValue: 45000, maxValue: 150000, unitText: "YEAR" },
    en: {
      badge: "1099 / Commission-Only Partner",
      title: "Independent Sales Agent",
      location: "4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309 (Remote / South FL Field)",
      comp: "$45,000–$150,000+/yr Est. (15%–25% Uncapped Commission + Fast Payouts)",
      summary:
        "Flexible independent partner role. Leverage your existing South Florida business network or prospect on your own schedule; Nano Signs handles all graphic design, printing, fabrication, and delivery.",
      responsibilities: [
        "Generate B2B signage, banner, LED display, and print orders from your network",
        "Submit project specs to our Fort Lauderdale estimating team for fast quotes",
        "Manage client relationships while Nano Signs handles production and fulfillment",
      ],
      requirements: [
        "Self-motivated closer with B2B, advertising, or local business connections",
        "1099 independent contractor status; work on your own schedule",
        "Bilingual (English/Spanish) is a major advantage in South Florida",
      ],
    },
    es: {
      badge: "Socio 1099 / Solo Comisión",
      title: "Agente de Ventas Independiente",
      location: "4567 Powerline Rd, Oakland Park / Fort Lauderdale, FL 33309 (Remoto / Campo Sur FL)",
      comp: "$45,000–$150,000+/año Est. (15%–25% Comisión Sin Límite + Pagos Rápidos)",
      summary:
        "Rol flexible de socio independiente. Aprovecha tu red de contactos comerciales en el Sur de Florida o prospecta en tu propio horario; Nano Signs se encarga de todo el diseño gráfico, impresión, fabricación y entrega.",
      responsibilities: [
        "Generar órdenes B2B de letreros, banners, pantallas LED e impresión",
        "Enviar especificaciones a nuestro equipo en Fort Lauderdale para cotizar rápido",
        "Gestionar la relación con el cliente mientras Nano Signs produce y entrega",
      ],
      requirements: [
        "Vendedor independiente con contactos B2B o experiencia comercial",
        "Modalidad contratista 1099; maneja tu propio horario",
        "Bilingüe (Inglés/Español) es una gran ventaja en el Sur de Florida",
      ],
    },
  },
];

export function getJobBySlug(slug: string): CareerJob | undefined {
  return CAREER_JOBS.find((j) => j.slug === slug);
}
