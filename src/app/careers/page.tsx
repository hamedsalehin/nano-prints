import React from "react";
import { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CareersClient } from "@/components/CareersClient";

export const metadata: Metadata = {
  title: "Careers at Nano Signs | Signage & Printing Jobs in South Florida",
  description:
    "Join Nano Signs in Oakland Park / Fort Lauderdale (4567 Powerline Rd), serving Miami to Pompano Beach. Hiring Sales Reps, Independent Agents, Print Production Specialists & Sign Installers.",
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

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <CareersClient />
      <Footer />
    </main>
  );
}
