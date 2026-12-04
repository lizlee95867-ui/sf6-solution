import type { Metadata } from "next";
import Link from "@/components/i18n/link";
import Script from "next/script";
import { Check, Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { sf6Products } from "@/lib/sf6-products";

export const metadata: Metadata = {
  title: `Contact ${siteConfig.site_name} | Technical Consultation & Quote`,
  description:
    "Contact SF6 Solution for SF6 leak detectors, gas analyzers, recovery units, purification systems, rental equipment, or on-site GIS gas services.",
  alternates: { canonical: `${siteConfig.site_domain}/contact` },
};

const inquiryOptions = [
  "Not sure — recommend an SF6 solution",
  ...sf6Products.map((p) => `${p.model} ${p.name}`),
  "On-Site SF6 Gas Services",
  "Equipment Rental & Field Support",
  "Monitoring System Integration",
  "Gas Purification & Reuse",
  "OEM Manufacturing & Customization",
  "Maintenance, Calibration & Training",
];

const fieldClass =
  "mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20";

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ message?: string; product?: string; source?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const message = resolvedSearchParams?.message ?? "";
  const requestedProduct = resolvedSearchParams?.product ?? "";
  const selectedProduct = inquiryOptions.includes(requestedProduct) ? requestedProduct : "";
  const inquirySource = (resolvedSearchParams?.source ?? "/contact").slice(0, 160);

  return (
    <div className="bg-[#061322] text-white">
      <Script id="contact-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${siteConfig.site_name}`,
          url: `${siteConfig.site_domain}/contact`,
          mainEntity: {
            "@type": "Organization",
            name: siteConfig.brand.legalName,
            email: siteConfig.contact.email,
            telephone: siteConfig.contact.phone,
            address: siteConfig.contact.address,
          },
        })}
      </Script>

      <section className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="section-kicker-dark">Technical Consultation</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.0] tracking-[-.04em] sm:text-6xl">
            Discuss Your SF6 Equipment or Service Project
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Share your switchgear voltage level, gas volume, testing parameters, or project schedule.
            Our engineers will respond with model recommendations, datasheets, and a tailored quotation.
          </p>
        </div>
      </section>

      <section id="inquiry" className="bg-[#f4f7fb] py-20 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:px-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <p className="section-kicker">Inquiry Form</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Request a Technical Quote</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Submitted directly to our SF6 engineering desk. Please avoid placing external URLs inside
              the message body.
            </p>

            <form method="POST" action="/api/inquiry" className="mt-8 space-y-5" suppressHydrationWarning>
              <input type="hidden" name="from_company" value={siteConfig.brand.legalName} />
              <input
                type="hidden"
                name="referer"
                value={`${siteConfig.site_domain}${inquirySource.startsWith("/") ? inquirySource : "/contact"}`}
              />
              <input type="hidden" name="landing_page" value={inquirySource} />
              <input type="hidden" name="success_path" value="/inquiry/success" />
              <input type="hidden" name="failure_path" value="/inquiry/success" />

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Name <span className="font-normal text-slate-400">(Optional)</span>
                  <input
                    type="text"
                    name="name"
                    minLength={2}
                    maxLength={30}
                    autoComplete="name"
                    className={fieldClass}
                    placeholder="Your name"
                  />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Work Email <span className="text-sky-600">*</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className={fieldClass}
                    placeholder="name@company.com"
                  />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Company / Utility
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    className={fieldClass}
                    placeholder="Company or utility name"
                  />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Country / Region
                  <input
                    type="text"
                    name="country"
                    autoComplete="country-name"
                    className={fieldClass}
                    placeholder="Country or region"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-slate-700">
                Phone / WhatsApp
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className={fieldClass}
                  placeholder="Include country code"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Product or Service of Interest <span className="text-sky-600">*</span>
                <select
                  name="product_name"
                  required
                  defaultValue={selectedProduct}
                  className={`${fieldClass} appearance-none pr-10`}
                >
                  <option value="" disabled>
                    Select a product model or service...
                  </option>
                  {inquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Project Requirements <span className="text-sky-600">*</span>
                <textarea
                  name="content"
                  required
                  minLength={5}
                  maxLength={2000}
                  rows={6}
                  defaultValue={message}
                  className={`${fieldClass} min-h-40 py-3 leading-7`}
                  placeholder="Switchgear/GIS voltage class, estimated SF6 quantity (kg), required coupling standards (DN20/DN8), power supply, or service schedule..."
                />
                <span className="mt-2 block text-xs font-normal text-slate-500">
                  5–2,000 characters. Plain text only.
                </span>
              </label>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input
                  type="checkbox"
                  name="consent"
                  value="yes"
                  required
                  className="mt-1 h-4 w-4 accent-sky-600"
                />
                <span>
                  I agree to the processing of my inquiry information according to the{" "}
                  <Link href="/privacy-policy" className="font-semibold text-sky-700 underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-sky-600 px-7 font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
              >
                <MessageSquare className="h-5 w-5" />
                Submit Technical Inquiry
              </button>
            </form>
          </div>

          <aside className="h-fit rounded-2xl bg-[#07182c] p-7 text-white shadow-xl sm:p-9 lg:sticky lg:top-24">
            <h2 className="text-2xl font-semibold">Helpful Details to Share</h2>
            <div className="mt-6 space-y-3">
              {[
                "Switchgear / GIS voltage class (MV, HV, or UHV)",
                "Estimated SF6 gas quantity per compartment or job",
                "Required testing parameters (purity, dew point, SO2/H2S/CO)",
                "Desired storage volume or external tank needs",
                "Equipment couplings (DN20 / DN8) & cylinder standards",
                "Local power supply (voltage & frequency)",
                "Purchase vs. rental vs. on-site service preference",
                "Target delivery timeline or site location",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 border-t border-white/10 pt-8">
              <h3 className="font-semibold text-white">Direct Contact</h3>
              <div className="mt-5 space-y-5 text-sm">
                <a href={`mailto:${siteConfig.contact.email}`} className="flex gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-400">
                      Email
                    </span>
                    <span className="mt-0.5 block font-medium text-white">
                      {siteConfig.contact.email}
                    </span>
                  </span>
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex gap-3.5"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-400">
                      Phone
                    </span>
                    <span className="mt-0.5 block font-medium text-white">
                      {siteConfig.contact.phone}
                    </span>
                  </span>
                </a>
                <div className="flex gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-400">
                      Manufacturing Base
                    </span>
                    <span className="mt-0.5 block leading-6 text-slate-300">
                      {siteConfig.contact.address}
                    </span>
                  </span>
                </div>
                <div className="flex gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-400">
                      Business Hours
                    </span>
                    <span className="mt-0.5 block text-slate-300">
                      {siteConfig.contact.hoursLong}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
