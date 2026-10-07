import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbHero from "@/components/BreadcrumbHero";
import ScrollReveal from "@/components/ScrollReveal";
import { getArea, getAllAreaSlugs, areas, CLINICS } from "@/lib/localities";

const BASE = "https://happytoothdental.in";

// ─── Static generation ────────────────────────────────────────────────────────
export function generateStaticParams() {
 return getAllAreaSlugs().map((locality) => ({ locality }));
}

// ─── Per-page metadata ────────────────────────────────────────────────────────
export async function generateMetadata({
 params,
}: {
 params: Promise<{ locality: string }>;
}): Promise<Metadata> {
 const { locality } = await params;
 const area = getArea(locality);
 if (!area) return {};

 const url = `/dentist-in/${area.slug}`;
 const image = "/images/indian_dental_health.webp";

 return {
  title: area.metaTitle,
  description: area.metaDesc,
  alternates: { canonical: url },
  openGraph: {
   title: area.metaTitle,
   description: area.metaDesc,
   url,
   images: [{ url: image, width: 1200, height: 630, alt: area.heading }],
  },
  twitter: {
   card: "summary_large_image",
   title: area.metaTitle,
   description: area.metaDesc,
   images: [image],
  },
 };
}

// ─── Page component ───────────────────────────────────────────────────────────
export default async function AreaPage({
 params,
}: {
 params: Promise<{ locality: string }>;
}) {
 const { locality } = await params;
 const area = getArea(locality);
 if (!area) notFound();

 const clinic = CLINICS[area.clinic];
 const url = `${BASE}/dentist-in/${area.slug}`;
 const nearby = area.nearby
  .map((slug) => areas.find((a) => a.slug === slug))
  .filter((a): a is NonNullable<typeof a> => Boolean(a));

 // The Dentist node is referenced by the @id already defined in the root
 // layout, not redeclared as a new business. HappyTooth has two physical
 // clinics; minting a third LocalBusiness per area page would be a fabricated
 // location, which is exactly what Google penalises. areaServed is the correct
 // way to say "we treat people from here".
 const schema = {
  "@context": "https://schema.org",
  "@graph": [
   {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: area.metaTitle,
    description: area.metaDesc,
    isPartOf: { "@id": `${BASE}/#website` },
    about: { "@id": clinic.schemaId },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: { "@id": `${url}#faq` },
   },
   {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
     { "@type": "ListItem", position: 1, name: "Home", item: BASE },
     {
      "@type": "ListItem",
      position: 2,
      name: "Areas We Serve",
      item: `${BASE}/dentist-in`,
     },
     { "@type": "ListItem", position: 3, name: area.heading },
    ],
   },
   {
    "@type": "Dentist",
    "@id": clinic.schemaId,
    name: `${clinic.name} (${clinic.short})`,
    url: `${BASE}${clinic.page}`,
    telephone: clinic.phone,
    areaServed: {
     "@type": "Place",
     name: area.name,
     address: {
      "@type": "PostalAddress",
      addressLocality: area.name,
      addressRegion: "Kerala",
      addressCountry: "IN",
     },
    },
   },
   {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: area.faqs.map((f) => ({
     "@type": "Question",
     name: f.q,
     acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
   },
  ],
 };

 return (
  <div>
   <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
   />

   <BreadcrumbHero
    title={area.heading}
    currentPage={area.name}
    bgImage="/images/indian_dental_health.webp"
   />

   {/* Intro + the honest distance statement */}
   <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Areas We Serve
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        Your nearest clinic is{" "}
        <span className="text-accent-teal">{clinic.short}</span>
       </h2>
       <p className="text-soft-gray text-xs md:text-sm leading-relaxed">
        {clinic.name} · about {area.km} km from {area.name}, roughly{" "}
        {area.mins} minutes · {clinic.hours}
       </p>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto space-y-4 text-soft-gray text-sm md:text-base leading-relaxed">
      {area.intro.map((para, idx) => (
       <p key={idx}>{para}</p>
      ))}
     </ScrollReveal>
    </div>
   </section>

   {/* What people here come for */}
   <section className="py-20 bg-bg-light-blue/20 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Treatment
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        What patients from {area.name} come for
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
      {area.commonReasons.map((reason, idx) => (
       <div
        key={idx}
        className="bg-white border border-gray-100 rounded-3xl p-6 text-soft-gray text-sm leading-relaxed"
       >
        <span className="block w-1.5 h-6 bg-primary-teal rounded-full mb-4"></span>
        {reason}
       </div>
      ))}
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto mt-10 text-center">
      <Link
       href="/services"
       className="text-primary-teal hover:text-navy-blue transition-colors text-xs font-bold"
      >
       See all treatments
      </Link>
     </ScrollReveal>
    </div>
   </section>

   {/* Getting here */}
   <section className="py-20 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Getting Here
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        The drive from {area.name}
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto space-y-4 text-soft-gray text-sm md:text-base leading-relaxed">
      {area.gettingHere.map((para, idx) => (
       <p key={idx}>{para}</p>
      ))}
      <p className="text-xs pt-2">{clinic.address}</p>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto mt-10 flex flex-wrap justify-center gap-4">
      <a
       href={clinic.telLink}
       className="bg-primary-teal hover:bg-navy-blue text-white font-bold text-xs py-3.5 px-7 rounded-full transition-all duration-300 shadow-md"
      >
       Call {clinic.phone}
      </a>
      <a
       href={clinic.waLink}
       target="_blank"
       rel="noopener noreferrer"
       className="bg-navy-blue hover:bg-primary-teal text-white font-bold text-xs py-3.5 px-7 rounded-full transition-all duration-300 shadow-md"
      >
       Chat on WhatsApp
      </a>
      <a
       href={clinic.mapUrl}
       target="_blank"
       rel="noopener noreferrer"
       className="bg-white border border-gray-250 hover:border-primary-teal text-navy-blue font-bold text-xs py-3.5 px-7 rounded-full transition-all duration-300 shadow-sm"
      >
       Open Google Maps
      </a>
     </ScrollReveal>
    </div>
   </section>

   {/* FAQs */}
   <section className="py-20 bg-bg-light-blue/20 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Questions
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        Asked by patients from {area.name}
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto space-y-4">
      {area.faqs.map((faq, idx) => (
       <div
        key={idx}
        className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 space-y-3"
       >
        <h3 className="font-extrabold text-navy-blue text-sm md:text-base leading-snug">
         {faq.q}
        </h3>
        <p className="text-soft-gray text-sm leading-relaxed">{faq.a}</p>
       </div>
      ))}
     </ScrollReveal>
    </div>
   </section>

   {/* Nearby areas + the clinic page */}
   <section className="py-20 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
       <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-blue leading-tight text-balance">
        Nearby areas we also serve
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto flex flex-wrap justify-center gap-3">
      {nearby.map((a) => (
       <Link
        key={a.slug}
        href={`/dentist-in/${a.slug}`}
        className="bg-bg-light-blue/40 hover:bg-primary-teal hover:text-white border border-gray-100 text-navy-blue font-bold text-xs py-3 px-6 rounded-full transition-colors"
       >
        {a.name}
       </Link>
      ))}
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto mt-10 pt-8 border-t border-gray-100 flex flex-wrap justify-center gap-6 text-xs font-bold">
      <Link
       href={clinic.page}
       className="text-primary-teal hover:text-navy-blue transition-colors"
      >
       About our {clinic.short} clinic
      </Link>
      <Link
       href="/dentist-in"
       className="text-primary-teal hover:text-navy-blue transition-colors"
      >
       All areas we serve
      </Link>
      <Link
       href="/contact"
       className="text-primary-teal hover:text-navy-blue transition-colors"
      >
       Book an appointment
      </Link>
     </ScrollReveal>
    </div>
   </section>
  </div>
 );
}
