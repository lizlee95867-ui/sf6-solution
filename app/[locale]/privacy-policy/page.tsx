import type { Metadata } from "next";
import Link from "@/components/i18n/link";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.site_name} (${siteConfig.brand.legalName}) handles information submitted through our technical inquiry form.`,
  alternates: { canonical: `${siteConfig.site_domain}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#f4f7fb] text-slate-900">
      <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="section-kicker">Legal & Data Protection</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-6 leading-7 text-slate-600">
          This Privacy Policy explains how {siteConfig.site_name} ({siteConfig.brand.legalName})
          collects and uses contact and project information submitted through our website.
        </p>

        <div className="mt-12 space-y-10 leading-7 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-950">1. Information We Collect</h2>
            <p className="mt-3">
              When you submit a technical inquiry or request a datasheet or quotation, we collect the
              information you provide—such as your name, work email address, company name, country,
              phone number, selected product/service, and project details.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-950">2. How We Use Information</h2>
            <p className="mt-3">
              We use submitted information strictly to evaluate your SF6 equipment or service
              requirements, prepare technical recommendations and quotations, and communicate with
              you regarding your project.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-950">3. Data Sharing & Retention</h2>
            <p className="mt-3">
              We do not sell your personal information. Inquiry details are shared only with our
              internal engineering, sales, and authorized technical service personnel as needed to
              respond to your request.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-950">4. Your Rights & Contact</h2>
            <p className="mt-3">
              To request access to, correction of, or deletion of your inquiry data, please email{" "}
              <a
                className="font-semibold text-sky-700 underline"
                href={`mailto:${siteConfig.contact.email}`}
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>

        <Link
          href="/contact"
          className="mt-12 inline-flex min-h-12 items-center rounded-md bg-sky-600 px-6 font-semibold text-white transition hover:bg-sky-700"
        >
          Return to Contact Form
        </Link>
      </div>
    </div>
  );
}
