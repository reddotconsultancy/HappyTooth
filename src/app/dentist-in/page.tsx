import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbHero from "@/components/BreadcrumbHero";
import ScrollReveal from "@/components/ScrollReveal";
import { areas, getAreasForClinic, CLINICS } from "@/lib/localities";
import { servicesData } from "@/lib/services-data";

const BASE = "https://happytoothdental.in";

export const metadata: Metadata = {
 title: "Areas We Serve | Dental Clinics Across North Thiruvananthapuram",
 description:
  "HappyTooth has two clinics, at Murukkumpuzha and Kallambalam, serving Mangalapuram, Kaniyapuram, Kazhakkoottam, Attingal, Varkala, Navaikulam and the towns around them. Distances, drive times and which clinic to call.",
 alternates: { canonical: "/dentist-in" },
 robots: { index: true, follow: true },
 openGraph: {
  title: "Areas We Serve | HappyTooth Dental Clinics",
  description:
   "Two clinics, at Murukkumpuzha and Kallambalam, covering north Thiruvananthapuram. Find your nearest, with real distances and drive times.",
  url: "/dentist-in",
  images: [
   {
    url: "/images/indian_dental_health.webp",
    width: 1200,
    height: 630,
    alt: "HappyTooth Dental Clinics, areas we serve",
   },
  ],
 },
};

const FAQS = [
 {
  q: "How many HappyTooth clinics are there?",
  a: "Two. HappyTooth Smile Studio at Thoppumukku junction in Murukkumpuzha, and HappyTooth Dental Care & Root Canal Centre at Alinmoodu, Kallambalam. Every area listed on this page is served by one of those two. We do not operate branches anywhere else, and we would rather say so than list addresses we do not have.",
 },
 {
  q: "Which clinic should I go to?",
  a: "Whichever is nearer, with two exceptions. If you need a Sunday or public holiday appointment, it has to be Murukkumpuzha, because Kallambalam runs Monday to Saturday. If you need implants, orthodontics or smile design, Murukkumpuzha is the larger facility equipped for them. Straightforward root canal treatment is done to the same standard at both.",
 },
 {
  q: "Do you charge more for patients travelling from further away?",
  a: "No. Treatment costs the same whoever you are and wherever you have driven from. The price depends on the tooth and the procedure, and you are given it in full after the examination and before anything begins.",
 },
 {
  q: "Is there parking?",
  a: "The Murukkumpuzha studio has private parking on site with room for six or more cars, and the clinic is on the ground floor with no stairs from the car to the chair. That is the main reason families bring elderly relatives there.",
 },
 {
  q: "Can I be seen the same day if I am in pain?",
  a: "Usually yes. Call the clinic nearest you and say it is urgent: Murukkumpuzha on +91 73561 00602, open all seven days, or Kallambalam on +91 87144 70808, Monday to Saturday. Dental abscesses and severe toothache are treated as emergencies rather than queued behind routine appointments.",
 },
 {
  q: "Do you treat patients visiting from outside Kerala or abroad?",
  a: "Yes, regularly. Where the case allows, treatment is compressed into fewer appointments to fit a visit. Send an X-ray or a clear photograph on WhatsApp before you travel and we will tell you honestly what is achievable in your window.",
 },
];

export default function AreasPage() {
 const groups = [
  { clinic: CLINICS.murukkumpuzha, list: getAreasForClinic("murukkumpuzha") },
  { clinic: CLINICS.kallambalam, list: getAreasForClinic("kallambalam") },
 ];

 const schema = {
  "@context": "https://schema.org",
  "@graph": [
   {
    "@type": "CollectionPage",
    "@id": `${BASE}/dentist-in#webpage`,
    url: `${BASE}/dentist-in`,
    name: "Areas We Serve",
    description:
     "The towns around the two HappyTooth clinics, with the nearest clinic and the drive from each.",
    isPartOf: { "@id": `${BASE}/#website` },
    about: [
     { "@id": CLINICS.murukkumpuzha.schemaId },
     { "@id": CLINICS.kallambalam.schemaId },
    ],
    breadcrumb: { "@id": `${BASE}/dentist-in#breadcrumb` },
    mainEntity: { "@id": `${BASE}/dentist-in#arealist` },
   },
   {
    "@type": "BreadcrumbList",
    "@id": `${BASE}/dentist-in#breadcrumb`,
    itemListElement: [
     { "@type": "ListItem", position: 1, name: "Home", item: BASE },
     { "@type": "ListItem", position: 2, name: "Areas We Serve" },
    ],
   },
   {
    "@type": "ItemList",
    "@id": `${BASE}/dentist-in#arealist`,
    name: "Areas served by HappyTooth Dental Clinics",
    numberOfItems: areas.length,
    itemListElement: areas.map((a, i) => ({
     "@type": "ListItem",
     position: i + 1,
     name: `Dentist in ${a.name}`,
     url: `${BASE}/dentist-in/${a.slug}`,
    })),
   },
   {
    "@type": "FAQPage",
    "@id": `${BASE}/dentist-in#faq`,
    mainEntity: FAQS.map((f) => ({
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
    title="Areas We Serve"
    currentPage="Areas We Serve"
    bgImage="/images/indian_dental_health.webp"
   />

   {/* Intro */}
   <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Two Clinics
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        Find your nearest clinic
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto space-y-4 text-soft-gray text-sm md:text-base leading-relaxed">
      <p>
       HappyTooth has two locations, at Murukkumpuzha and Kallambalam, and no
       others. Between them they cover the belt of towns running north from
       Kazhakkoottam up to Navaikulam, and west across to Varkala and the
       coastal villages. Rather than claim branches we do not have, this page
       lists every town we treat patients from, which of the two clinics is
       nearest, and how far it actually is by road.
      </p>
      <p>
       The distances below are road distances, not straight lines, and the drive
       times assume normal traffic rather than the worst of the morning rush
       towards Technopark. If you are on the edge of two of these areas, call
       either number and we will tell you which clinic suits your case better.
       That answer sometimes depends more on what you need done than on which is
       closer.
      </p>
     </ScrollReveal>
    </div>
   </section>

   {/* Areas by clinic */}
   <section className="py-20 bg-bg-light-blue/20 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Coverage
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        Every area, and the clinic that serves it
       </h2>
      </div>
     </ScrollReveal>

     <div className="max-w-4xl mx-auto space-y-14">
      {groups.map(({ clinic, list }) => (
       <ScrollReveal key={clinic.slug}>
        <div className="space-y-6">
         <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-extrabold text-navy-blue leading-tight text-balance">
           {clinic.name}
          </h3>
          <p className="text-soft-gray text-xs md:text-sm leading-relaxed">
           {clinic.address}
          </p>
          <p className="text-soft-gray text-xs md:text-sm leading-relaxed">
           {clinic.hours} · {clinic.phone}
          </p>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((a) => (
           <Link
            key={a.slug}
            href={`/dentist-in/${a.slug}`}
            className="bg-white hover:bg-bg-light-blue/40 border border-gray-100 hover:border-primary-teal rounded-3xl p-6 transition-colors group"
           >
            <span className="block font-extrabold text-navy-blue text-sm group-hover:text-primary-teal transition-colors">
             Dentist in {a.name}
            </span>
            <span className="block text-soft-gray text-xs mt-2">
             about {a.km} km · roughly {a.mins} minutes
            </span>
           </Link>
          ))}
         </div>

         <div className="pt-2 flex flex-wrap gap-6 text-xs font-bold">
          <Link
           href={clinic.page}
           className="text-primary-teal hover:text-navy-blue transition-colors"
          >
           About the {clinic.short} clinic
          </Link>
          <a
           href={clinic.telLink}
           className="text-primary-teal hover:text-navy-blue transition-colors"
          >
           Call {clinic.phone}
          </a>
          <a
           href={clinic.mapUrl}
           target="_blank"
           rel="noopener noreferrer"
           className="text-primary-teal hover:text-navy-blue transition-colors"
          >
           Open in Google Maps
          </a>
         </div>
        </div>
       </ScrollReveal>
      ))}
     </div>
    </div>
   </section>

   {/* At-a-glance table */}
   <section className="py-20 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        At a Glance
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        Distances from each town
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto overflow-x-auto">
      <table className="w-full text-left text-sm">
       <thead>
        <tr className="border-b border-gray-200">
         <th className="py-3 pr-4 font-extrabold text-navy-blue text-xs uppercase tracking-wider">
          Area
         </th>
         <th className="py-3 pr-4 font-extrabold text-navy-blue text-xs uppercase tracking-wider">
          Nearest clinic
         </th>
         <th className="py-3 pr-4 font-extrabold text-navy-blue text-xs uppercase tracking-wider">
          Distance
         </th>
         <th className="py-3 font-extrabold text-navy-blue text-xs uppercase tracking-wider">
          Drive
         </th>
        </tr>
       </thead>
       <tbody className="text-soft-gray">
        {[...areas]
         .sort((a, b) => a.km - b.km)
         .map((a) => (
          <tr key={a.slug} className="border-b border-gray-100">
           <td className="py-3 pr-4">
            <Link
             href={`/dentist-in/${a.slug}`}
             className="font-bold text-navy-blue hover:text-primary-teal transition-colors"
            >
             {a.name}
            </Link>
           </td>
           <td className="py-3 pr-4">{CLINICS[a.clinic].short}</td>
           <td className="py-3 pr-4">about {a.km} km</td>
           <td className="py-3">{a.mins} min</td>
          </tr>
         ))}
       </tbody>
      </table>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto mt-6">
      <p className="text-soft-gray text-xs leading-relaxed">
       Distances are by road from the centre of each town and are rounded. Drive
       times assume normal conditions.
      </p>
     </ScrollReveal>
    </div>
   </section>

   {/* Choosing between the two */}
   <section className="py-20 bg-bg-light-blue/20 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Which One
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        How the two clinics differ
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 space-y-4">
       <h3 className="font-extrabold text-navy-blue text-base leading-snug">
        HappyTooth Smile Studio, Murukkumpuzha
       </h3>
       <p className="text-soft-gray text-sm leading-relaxed">
        The larger and newer of the two, equipped for the full range of
        treatment: implants, orthodontics, smile design and paediatric care
        alongside everyday dentistry. Ground floor with private parking, and the
        only one of the two open on Sundays and public holidays.
       </p>
       <p className="text-soft-gray text-sm leading-relaxed">
        Best for weekend appointments, anything cosmetic or surgical, and
        families bringing children or elderly relatives.
       </p>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 space-y-4">
       <h3 className="font-extrabold text-navy-blue text-base leading-snug">
        HappyTooth Dental Care & Root Canal Centre, Kallambalam
       </h3>
       <p className="text-soft-gray text-sm leading-relaxed">
        The original practice, running since 2021, and the one this district
        knows us by. It was built around endodontics, which is the
        specialisation covering root canal treatment, pulp disease and saving
        teeth that have been badly damaged or infected.
       </p>
       <p className="text-soft-gray text-sm leading-relaxed">
        Best for root canal treatment and retreatment, and for anyone north of
        Attingal for whom it is simply the closer drive. Monday to Saturday.
       </p>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto mt-8 text-center">
      <p className="text-soft-gray text-sm leading-relaxed">
       Both are led by Dr. Thushara Sudhakaran, BDS, MDS in Endodontics, and the
       same team of specialists works across the two locations. Whichever you
       walk into, your case is assigned to the dentist trained for it rather
       than to whoever is free.
      </p>
     </ScrollReveal>
    </div>
   </section>

   {/* Treatments */}
   <section className="py-20 bg-white border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
     <ScrollReveal>
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
       <span className="text-primary-teal font-extrabold text-xs tracking-wider uppercase bg-primary-teal/10 py-1.5 px-4 rounded-full inline-block">
        Treatment
       </span>
       <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-blue leading-tight text-balance">
        Available to patients from every area
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
      {servicesData.map((s) => (
       <Link
        key={s.slug}
        href={`/services/${s.slug}`}
        className="bg-bg-light-blue/40 hover:bg-primary-teal hover:text-white border border-gray-100 text-navy-blue font-bold text-xs py-3 px-6 rounded-full transition-colors"
       >
        {s.title}
       </Link>
      ))}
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
        Before you make the drive
       </h2>
      </div>
     </ScrollReveal>

     <ScrollReveal className="max-w-3xl mx-auto space-y-4">
      {FAQS.map((faq, idx) => (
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

     <ScrollReveal className="max-w-3xl mx-auto mt-10 flex flex-wrap justify-center gap-6 text-xs font-bold">
      <Link
       href="/faq"
       className="text-primary-teal hover:text-navy-blue transition-colors"
      >
       All frequently asked questions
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
