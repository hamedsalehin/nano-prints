import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CAREER_JOBS, getJobBySlug } from "@/lib/careersData";
import { CareerJobDetailClient } from "@/components/CareerJobDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CAREER_JOBS.map((job) => ({ slug: job.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};

  const title = `${job.en.title} | Careers at Nano Signs`;
  const description = `${job.en.summary.slice(0, 150)}...`;
  const url = `https://nano-signs.com/careers/${job.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
    },
  };
}

export default async function CareerJobPage({ params }: PageProps) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const jobPostingSchema = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.en.title,
    description: `${job.en.summary} Responsibilities: ${job.en.responsibilities.join("; ")}. Requirements: ${job.en.requirements.join("; ")}.`,
    datePosted: "2026-12-06",
    validThrough: "2027-06-30T23:59:59Z",
    employmentType: job.employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: "Nano Signs",
      sameAs: "https://nano-signs.com",
      logo: "https://nano-signs.com/images/nano%20logo%20complete.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "4567 Powerline Rd",
        addressLocality: "Oakland Park",
        addressRegion: "FL",
        postalCode: "33309",
        addressCountry: "US",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: {
        "@type": "QuantitativeValue",
        minValue: job.baseSalary.minValue,
        maxValue: job.baseSalary.maxValue,
        unitText: job.baseSalary.unitText,
      },
    },
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
      />
      <Header />
      <CareerJobDetailClient job={job} />
      <Footer />
    </main>
  );
}
