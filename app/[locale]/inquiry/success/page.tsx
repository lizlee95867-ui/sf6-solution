import Link from "@/components/i18n/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/site.config";

type SuccessPageProps = {
  searchParams?: Promise<{
    product?: string | string[];
    product_slug?: string | string[];
    status?: string | string[];
    reason?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: `Inquiry Status | ${siteConfig.site_name}`,
  description: "View the submission status of your SF6 Solution inquiry.",
  alternates: { canonical: `${siteConfig.site_domain}/inquiry/success` },
  robots: { index: false, follow: true },
};

export default async function InquirySuccessPage({ searchParams }: SuccessPageProps) {
  const resolvedSearchParams = await searchParams;
  const product = Array.isArray(resolvedSearchParams?.product)
    ? resolvedSearchParams?.product[0]
    : resolvedSearchParams?.product;
  const status = Array.isArray(resolvedSearchParams?.status)
    ? resolvedSearchParams?.status[0]
    : resolvedSearchParams?.status;
  const reason = Array.isArray(resolvedSearchParams?.reason)
    ? resolvedSearchParams?.reason[0]
    : resolvedSearchParams?.reason;

  const isSuccess = status === "success";
  const failureMessage =
    reason === "content_length"
      ? "Project details must contain 5–2,000 characters. Please adjust your message and submit again."
      : reason === "content_link"
        ? "The inquiry system does not accept links in project details. Please remove links and submit again."
        : reason === "name_length"
          ? "If you provide a name, it must contain 2–30 characters. You may also leave it blank."
          : null;

  return (
    <div className="min-h-screen bg-[#061322] py-24 text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#081729] p-8 shadow-2xl sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            Inquiry {isSuccess ? "Received" : "Needs Attention"}
          </p>
          <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            {isSuccess ? "Thank you for your inquiry" : "We could not send your inquiry"}
          </h1>
          <p className="mb-8 text-base leading-7 text-slate-300 sm:text-lg">
            {isSuccess
              ? product
                ? `Your request for ${product} has been submitted successfully. Our SF6 engineering team will review it and reply shortly.`
                : "Your inquiry has been submitted successfully. Our SF6 engineering team will review it and reply shortly."
              : failureMessage ??
                (product
                  ? `We could not submit your request for ${product} right now. Please go back and try again, or contact us directly by email or phone.`
                  : "We could not submit your request right now. Please go back and try again, or contact us directly by email or phone.")}
          </p>

          <div className="grid gap-4 rounded-xl border border-white/10 bg-white/[.04] p-5 text-sm text-slate-300 sm:grid-cols-2">
            <div>
              <p className="mb-1 font-semibold text-white">Email</p>
              <p>{siteConfig.contact.email}</p>
            </div>
            <div>
              <p className="mb-1 font-semibold text-white">Phone</p>
              <p>{siteConfig.contact.phone}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="bg-sky-500 font-semibold text-slate-950 hover:bg-sky-400">
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/support-service">Support & Services</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact">Back to Contact</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
