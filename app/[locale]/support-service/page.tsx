import Image from "next/image";
import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Sparkles, Wrench } from "lucide-react";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "Gas Services & Technical Support | On-Site SF6 Handling, Rental & OEM",
  description:
    "From on-site SF6 recovery and gas testing to GIS monitoring integration, short-term equipment rental, calibration, and OEM engineering.",
  alternates: { canonical: `${siteConfig.site_domain}/support-service` },
};

const findRightServices = [
  {
    title: "Purify & Reclaim Gas for SF6 Reuse",
    icon: "/images/sf6/service/find/purify-reclaim.png",
    anchor: "#cap-purification",
  },
  {
    title: "Technical Assistance",
    icon: "/images/sf6/service/find/technical-assistance.png",
    anchor: "#cap-onsite",
  },
  {
    title: "Integrate a Monitoring System",
    icon: "/images/sf6/service/find/integrate-monitoring.png",
    anchor: "#cap-monitoring",
  },
  {
    title: "Rent Equipment",
    icon: "/images/sf6/service/find/rental-equipment.png",
    anchor: "#cap-rental",
  },
  {
    title: "OEM Custom Engineering",
    icon: "/images/sf6/service/find/oem-engineering.png",
    anchor: "#cap-oem",
  },
  {
    title: "Calibrate or Repair an Instrument",
    icon: "/images/sf6/service/find/calibrate-repair.png",
    anchor: "#cap-maintenance",
  },
];

const capabilities = [
  {
    id: "cap-onsite",
    eyebrow: "Gas Handling & Field Maintenance",
    title: "On-Site SF6 Gas Services",
    tags: "Gas Recovery · Evacuation · Testing · Refilling",
    description:
      "Gas handling is an important part of GIS installation, maintenance, and decommissioning. We support on-site recovery, evacuation, gas testing, and refilling using suitable equipment. The equipment needed and work involved depend on the switchgear condition, site requirements, and project location.",
  },
  {
    id: "cap-rental",
    eyebrow: "Short-term Equipment Rental",
    title: "Equipment Rental & Field Support",
    tags: "Rental · Operating Guidance · Field Support",
    description:
      "Short-term testing, maintenance, and inspection projects do not always require the purchase of additional equipment. We offer rental options for selected gas detection and handling instruments, with equipment selection and technical support based on project requirements and availability.",
  },
  {
    id: "cap-monitoring",
    eyebrow: "Sensor Design & Monitor Integration",
    title: "Monitoring System Integration",
    tags: "Online Monitor Integration · Commissioning",
    description:
      "Online monitoring systems measure gas concentration, pressure, moisture, and other parameters in GIS and industrial facilities. Services cover system design, installation, commissioning, and ongoing maintenance, including troubleshooting and calibration.",
  },
  {
    id: "cap-purification",
    eyebrow: "Gas Treatment for SF6 Reuse",
    title: "Gas Purification & Reuse",
    tags: "Reclamation · Purification · Recondition · Reuse",
    description:
      "Recovered SF6 may require further assessment and treatment before it can be considered for SF6 reuse. We provide equipment and technical solutions for gas analysis, purification, and reconditioning. Reusing gas that meets the applicable specifications can reduce new SF6 purchases and disposal costs.",
  },
  {
    id: "cap-oem",
    eyebrow: "OEM & Private-Label Production",
    title: "OEM Manufacturing & Customization",
    tags: "Labeling · Product Customization",
    description:
      "As a manufacturer of SF6 gas-handling equipment and monitoring instruments, we offer OEM production, private labeling, and customized product configurations. Options may include measurement ranges, sensor modules, communication interfaces, product design, and customer branding.",
  },
  {
    id: "cap-maintenance",
    eyebrow: "After-Sales Technical Support",
    title: "Maintenance, Calibration & Training",
    tags: "Technical Assistance · Repair · Operator Training",
    description:
      "After-sales services cover calibration, troubleshooting, maintenance, and repair of supported gas detection and handling equipment. Technical assistance and operator training are also available to support equipment operation and routine maintenance.",
  },
];

const serviceProcess = [
  {
    num: "01",
    title: "SF6 Service Consultation",
    copy: "Share your equipment type, site location, service requirements, and schedule to tailor your project.",
    icon: "/images/sf6/service/process/consultation.png",
  },
  {
    num: "02",
    title: "Field Survey",
    copy: "A preliminary site survey covers equipment conditions, gas connections, site access, and available working space to identify required preparations.",
    icon: "/images/sf6/service/process/field-survey.png",
  },
  {
    num: "03",
    title: "Service Preparation",
    copy: "Gas-handling equipment, cylinders, hoses, and testing instruments are selected and checked based on field conditions.",
    icon: "/images/sf6/service/process/preparation.png",
  },
  {
    num: "04",
    title: "SF6 Gas Handling",
    copy: "Technicians recover SF6 gas, evacuate the gas compartment, and refill it after maintenance to the specified operating pressure.",
    icon: "/images/sf6/service/process/gas-handling.png",
  },
  {
    num: "05",
    title: "Verification & Reporting",
    copy: "Check the final gas pressure, perform any required gas-quality or leak tests, and document the results for handover.",
    icon: "/images/sf6/service/process/verification.png",
  },
];

const fieldPhotos = Array.from({ length: 15 }, (_, idx) => ({
  src: `/images/sf6/service/field/field-${idx + 1}.png`,
  alt: `SF6 field service and substation deployment case ${idx + 1}`,
}));

export default function SupportServicePage() {
  return (
    <div className="bg-[#061322] text-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-white/10 py-24 sm:py-28">
        <Image
          src="/images/sf6/home/banner-onsite.jpg"
          alt="On-site SF6 gas handling and technical support"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,13,26,.96)_0%,rgba(6,19,34,.86)_58%,rgba(6,19,34,.52)_100%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(56,189,248,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,.1)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-sky-300">
              <Sparkles className="h-4 w-4" />
              Support & Field Engineering
            </div>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.0] tracking-[-.04em] sm:text-6xl">
              Gas Services & Technical Support
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-200">
              From on-site SF6 recovery and gas testing to monitoring systems, equipment rental and
              calibration, we support gas handling, analysis and instrument maintenance for power and
              industrial applications.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact?product=On-Site%20SF6%20Gas%20Services&source=%2Fsupport-service"
                className="inline-flex min-h-14 items-center gap-2 rounded-md bg-sky-500 px-7 font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Schedule a Service Consultation
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#field-experience"
                className="inline-flex min-h-14 items-center gap-2 rounded-md border border-white/25 bg-white/5 px-7 font-semibold text-white transition hover:bg-white/10"
              >
                View Field Experience
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FIND THE RIGHT SERVICE */}
      <section className="bg-[#f4f7fb] py-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="text-center">
            <p className="section-kicker">Quick Selector</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Find the Right Service
            </h2>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {findRightServices.map((svc) => (
              <a
                key={svc.title}
                href={svc.anchor}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sky-50 p-2">
                  <Image
                    src={svc.icon}
                    alt={svc.title}
                    fill
                    className="object-contain p-1.5"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-950 group-hover:text-sky-700">
                    {svc.title}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sky-600">
                    View details
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE CAPABILITIES */}
      <section id="capabilities" className="bg-white py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="section-kicker">Service Capabilities</p>
            <h2 className="section-title mt-4">
              End-to-end engineering, rental & field maintenance
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {capabilities.map((cap, idx) => (
              <article
                key={cap.id}
                id={cap.id}
                className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafd] p-7 transition hover:border-sky-300 hover:shadow-lg sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
                      0{idx + 1} · {cap.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                    {cap.title}
                  </h3>
                  <p className="mt-2 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
                    {cap.tags}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <Link
                    href={`/contact?product=${encodeURIComponent(cap.title)}&source=%2Fsupport-service`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
                  >
                    Request {cap.title}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE PROCESS */}
      <section id="process" className="bg-[#081729] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="section-kicker-dark">How We Execute On-Site</p>
            <h2 className="section-title mt-4">5-Step SF6 Service Process</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Every substation or switchgear gas-handling engagement follows a documented five-step
              execution sequence to ensure personnel safety, zero avoidable emissions, and verified
              handover records.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-5">
            {serviceProcess.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-white/10 bg-white/[.04] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-sky-400">{step.num}</span>
                  <div className="relative h-11 w-11 overflow-hidden rounded-lg bg-white p-1.5">
                    <Image
                      src={step.icon}
                      alt={step.title}
                      fill
                      className="object-contain p-1"
                      sizes="44px"
                    />
                  </div>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-300">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIELD EXPERIENCE (15 REAL PHOTOS) */}
      <section id="field-experience" className="bg-[#f4f7fb] py-24 text-slate-950">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="section-kicker">Proven In The Field</p>
              <h2 className="section-title mt-4">Substation & GIS Field Experience</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Real on-site operations covering UHV GIS installation, SF6 recovery bases, mobile
                service workstations, gas quality verification, and emergency response deployments.
              </p>
            </div>
            <Link
              href="/contact?source=%2Fsupport-service"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-md bg-sky-600 px-6 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Discuss Your Site Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {fieldPhotos.map((photo, index) => (
              <figure
                key={photo.src}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-xs"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw"
                />
                <figcaption className="absolute bottom-2 left-2 rounded bg-[#061322]/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300 backdrop-blur">
                  #{String(index + 1).padStart(2, "0")}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#061322] py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Wrench className="mx-auto h-11 w-11 text-sky-400" />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to plan your SF6 service, rental, or OEM project?
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Tell us your equipment voltage class, SF6 volume, and target timeline—our specialists will
            respond with a tailored technical plan.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-slate-300">
            {[
              "On-site GIS handling",
              "IEC 60480 gas reclamation",
              "CNAS calibration",
              "OEM private-label support",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2"
              >
                <Check className="h-4 w-4 text-sky-400" />
                {item}
              </span>
            ))}
          </div>
          <Link
            href="/contact?source=%2Fsupport-service"
            className="mt-9 inline-flex min-h-14 items-center gap-2 rounded-md bg-sky-500 px-8 font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Contact Service Team
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
