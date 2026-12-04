"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const facts = [
  { label: "Manufacturing Base", value: "100,000+ m²" },
  { label: "Skilled Personnel", value: "700+" },
  { label: "Global Reach", value: "75+ Countries" },
  { label: "Intellectual Property", value: "600+" },
  { label: "Invention Patents", value: "70+" },
  { label: "Customized Service", value: "60+" },
];

const milestones = [
  { year: "1997", text: "Founding of company Relations" },
  { year: "1998", text: "Design of China's first integrated hydrogen-generator solution" },
  { year: "1999", text: "Certified as a High-Tech Enterprise" },
  { year: "2000", text: "Introduction of China's first backpack-type dew point analyzer" },
  {
    year: "2004",
    text: "ISO 9001:2000 certification; RS-301 Thermal Conductivity Gas Analyzer project under China's Innovation Fund",
  },
  {
    year: "2006",
    text: "Pioneering China's first hydrogen-control device; Establishment of the Henan Province Engineering Research Center of Intelligent Instrumentation",
  },
  { year: "2007", text: "Establishment of the Henan Engineering Research Center of Power Equipment Monitor" },
  {
    year: "2008",
    text: "Launch of China's first nuclear-hydrogen leakage instrument; Award of a national Innofund project for the Intelligent SF6 Gas Sensor",
  },
  { year: "2009", text: "Change of company name to Henan Relations Co., Ltd." },
  { year: "2010", text: "Establishment of an Academician Workstation" },
  {
    year: "2011",
    text: "Named a Henan Provincial Innovative Enterprise; establishment of a Postdoctoral R&D Base",
  },
  { year: "2012", text: "Undertaking of a project under China's National High-tech R&D Program (863 Program)" },
  { year: "2013", text: "Launch of an SF6/CF4 mixed-gas recovery and purification equipment" },
  {
    year: "2014",
    text: "Pioneering China's first underground-substation SF6 leak warning and recovery equipment; introduction of the first nuclear-hydrogen instrument",
  },
  { year: "2015", text: "Listing on the National Equities Exchange and Quotations (NEEQ)" },
  { year: "2016", text: "Approval as a Qualified Supplier of CNNC" },
  {
    year: "2017",
    text: "Introduction of an IoT-based emergency response system for SF6 leakage in enclosed spaces; CNAS accreditation of the Relations calibration and testing laboratory",
  },
  {
    year: "2018",
    text: "Award for development and engineering application of intelligent SF6 gas recovery and regeneration equipment for high-voltage switchgear; power facilities installation & commissioning licence; successful commissioning of hydrogen monitoring equipment for a 1,000 MW unit at Tianwan Nuclear Power Plant",
  },
  {
    year: "2019",
    text: "Introduction of an SF6 gas lifecycle solution for State Grid applications; accreditation as an inspection and testing institution",
  },
  {
    year: "2020",
    text: "Relations enters the Innovation Tier of China's NEEQ; contribution to the Handbook of Live Detection Instruments; State Grid technical seminar on digital SF6 gas management",
  },
  {
    year: "2021",
    text: "Undertaking of a National Key R&D Program project on silicon-based gas-sensitive thin films; Quality Supplier recognition by China Southern Power Grid; technologies applied in overseas Hualong One nuclear power construction",
  },
  {
    year: "2022",
    text: "Second Prize of the Guangdong Provincial Technological Invention Award; commissioning of the SF6 gas recovery base for State Grid Henan Electric Power Company; SF6/N2 green-grid solution; acceptance and delivery of the world's first SF6 Gas Service Workstation",
  },
];

const honors = Array.from({ length: 8 }, (_, idx) => ({
  src: `/images/sf6/about/honors/honor-${idx + 1}.png`,
  label: `Honor Certificate ${idx + 1}`,
}));

const qualifications = Array.from({ length: 8 }, (_, idx) => ({
  src: `/images/sf6/about/qualifications/qualification-${idx + 1}.png`,
  label: `Qualification & Accreditation ${idx + 1}`,
}));

type TabId = "facts" | "milestones" | "credentials";

export function AboutTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("facts");

  const tabs: { id: TabId; label: string }[] = [
    { id: "facts", label: "FACTS" },
    { id: "milestones", label: "MILESTONES (1997–2022)" },
    { id: "credentials", label: "HONORS & QUALIFICATIONS" },
  ];

  return (
    <div>
      {/* Tab Controls */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-slate-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "rounded-lg px-6 py-3 text-xs font-bold tracking-[0.16em] transition sm:text-sm",
              activeTab === tab.id
                ? "bg-[#0a3c82] text-white shadow-md"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-sky-50 hover:text-sky-800"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-10">
        {activeTab === "facts" && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex min-h-[168px] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0c4594] to-[#072a5c] p-7 text-white shadow-lg"
              >
                <span className="text-lg font-medium text-sky-100">{fact.label}</span>
                <span className="mt-6 text-4xl font-bold tracking-tight text-white">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "milestones" && (
          <div className="mx-auto max-w-4xl">
            <div className="relative space-y-5 border-l-2 border-sky-200 pl-6 sm:pl-8">
              {milestones.map((m) => (
                <div
                  key={m.year}
                  className="relative rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-300"
                >
                  <span className="absolute -left-[33px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-sky-600 shadow sm:-left-[41px]" />
                  <span className="inline-block rounded bg-sky-100 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-800">
                    {m.year}
                  </span>
                  <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "credentials" && (
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Enterprise Honors</h3>
              <p className="mt-1 text-sm text-slate-600">
                National high-tech, innovation, and power-grid supplier recognitions.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {honors.map((item) => (
                  <figure
                    key={item.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-xs"
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      className="object-contain p-2"
                      sizes="(min-width: 640px) 25vw, 50vw"
                    />
                  </figure>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-950">
                Qualifications & Accreditations
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                CNAS calibration laboratory, ISO management certifications, and testing accreditations.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {qualifications.map((item) => (
                  <figure
                    key={item.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-xs"
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      className="object-contain p-2"
                      sizes="(min-width: 640px) 25vw, 50vw"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
