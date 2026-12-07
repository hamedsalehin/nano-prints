import React from "react";
import { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CareersClient } from "@/components/CareersClient";

export const metadata: Metadata = {
  title: "Careers at Nano Signs | Signage & Printing Jobs in South Florida",
  description:
    "Join Nano Signs in Fort Lauderdale (4567 Powerline Rd), serving Miami to Pompano Beach. Hiring Sales Reps, Independent Agents, Print Production Specialists & Sign Installers.",
  alternates: {
    canonical: "https://nano-signs.com/careers",
    languages: {
      en: "https://nano-signs.com/careers",
      "x-default": "https://nano-signs.com/careers",
    },
  },
  openGraph: {
    title: "Careers at Nano Signs | Signage & Printing Jobs in South Florida",
    description:
      "Hiring Printing & Signage Sales Reps, Independent Sales Agents, Print Production Specialists & Sign Installers in South Florida.",
    url: "https://nano-signs.com/careers",
    type: "website",
  },
};

const HIRING_ORG = {
  "@type": "Organization",
  name: "Nano Signs",
  sameAs: "https://nano-signs.com",
  logo: "https://nano-signs.com/images/nano%20logo%20complete.png",
};

const JOB_LOCATION = {
  "@type": "Place",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4567 Powerline Rd",
    addressLocality: "Fort Lauderdale",
    addressRegion: "FL",
    postalCode: "33309",
    addressCountry: "US",
  },
};

const AREA_SERVED = "Miami to Pompano Beach, South Florida";

export default function CareersPage() {
  const jobPostingsSchema = [
    {
      "@context": "https://schema.org/",
      "@type": "JobPosting",
      title: "Printing & Signage Sales Representative (Full-Time / Part-Time)",
      description:
        "Handle inbound leads, prospect local B2B accounts (restaurants, retail storefronts, events, real estate, contractors), prepare quotes for custom LED neon signs, ACM signs, banners, and vehicle/storefront graphics, and close deals across Miami to Pompano Beach.",
      datePosted: "2026-12-06",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: ["FULL_TIME", "PART_TIME"],
      hiringOrganization: HIRING_ORG,
      jobLocation: JOB_LOCATION,
      areaServed: AREA_SERVED,
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: { "@type": "QuantitativeValue", minValue: 18, maxValue: 45, unitText: "HOUR" },
      },
    },
    {
      "@context": "https://schema.org/",
      "@type": "JobPosting",
      title: "Independent Sales Agent (1099 / Commission-Only Partner)",
      description:
        "Flexible independent partner role serving Miami to Pompano Beach or remote. Leverage your existing South Florida business network; Nano Signs handles all graphic design, printing, fabrication, and delivery.",
      datePosted: "2026-12-06",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACTOR",
      hiringOrganization: HIRING_ORG,
      jobLocation: JOB_LOCATION,
      areaServed: AREA_SERVED,
      estimatedSalary: [
        {
          "@type": "MonetaryAmountDistribution",
          name: "base",
          currency: "USD",
          duration: "P1Y",
          percentile10: 45000,
          median: 85000,
          percentile90: 150000,
        },
      ],
    },
    {
      "@context": "https://schema.org/",
      "@type": "JobPosting",
      title: "Sign & Print Production Specialist (Experienced)",
      description:
        "On-site at 4567 Powerline Rd, Fort Lauderdale, FL. Operate wide-format commercial printers, laminators, plotters, and CNC/laser fabrication tools; handle RIP software prep, vinyl weeding/mounting, ACM sign assembly, and quality control.",
      datePosted: "2026-12-06",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      hiringOrganization: HIRING_ORG,
      jobLocation: JOB_LOCATION,
      areaServed: AREA_SERVED,
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: { "@type": "QuantitativeValue", minValue: 20, maxValue: 35, unitText: "HOUR" },
      },
    },
    {
      "@context": "https://schema.org/",
      "@type": "JobPosting",
      title: "Sign Installer (Field Installation Technician)",
      description:
        "Field installations across South Florida (Miami, Hollywood, Fort Lauderdale, Pompano Beach, Boca Raton). Install storefront ACM/channel signs, LED neon signs, window/wall vinyl graphics, dimensional lettering, and event displays.",
      datePosted: "2026-12-06",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: ["FULL_TIME", "CONTRACTOR"],
      hiringOrganization: HIRING_ORG,
      jobLocation: JOB_LOCATION,
      areaServed: AREA_SERVED,
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: { "@type": "QuantitativeValue", minValue: 22, maxValue: 40, unitText: "HOUR" },
      },
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingsSchema) }}
      />
      <Header />
      <CareersClient />
      <Footer />
    </main>
  );
}
