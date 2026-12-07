import Script from "next/script";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { getByNeedSolution, type ByNeedSlug } from "./by-need-data";
import { ByNeedSolutionView } from "./by-need-solution-view";

export function buildByNeedMetadata(slug: ByNeedSlug): Metadata {
  const solution = getByNeedSolution(slug);
  const pageUrl = `${siteConfig.site_domain}/solutions/${solution.slug}`;
  const ogImage = solution.integratedSolution.image || solution.bannerImage;

  return {
    title: solution.seo.title,
    description: solution.seo.description,
    keywords: [...solution.seo.keywords, siteConfig.brand.legalName],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: `${solution.seo.title} | ${siteConfig.site_name}`,
      description: solution.seo.description,
      images: [
        {
          url: ogImage,
          width: solution.integratedSolution.imageWidth || 1920,
          height: solution.integratedSolution.imageHeight || 663,
          alt: solution.heroTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${solution.heroTitle} | ${siteConfig.site_name}`,
      description: solution.heroDescription,
      images: [ogImage],
    },
  };
}

export function ByNeedSolutionPage({ slug }: { slug: ByNeedSlug }) {
  const solution = getByNeedSolution(slug);
  const pageUrl = `${siteConfig.site_domain}/solutions/${solution.slug}`;
  const primaryImage = solution.integratedSolution.image || solution.bannerImage;

  return (
    <>
      <Script id={`solution-schema-${solution.slug}`} type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: solution.heroTitle,
              description: solution.heroDescription,
              url: pageUrl,
              image: `${siteConfig.site_domain}${primaryImage}`,
              provider: {
                "@type": "Organization",
                name: siteConfig.brand.legalName,
                url: siteConfig.site_domain,
              },
              areaServed: "Worldwide",
              serviceType: solution.applySection.items.map((item) => item.title),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: siteConfig.site_domain,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Solutions",
                  item: `${siteConfig.site_domain}/solutions`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: solution.heroTitle,
                  item: pageUrl,
                },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: solution.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ],
        })}
      </Script>
      <ByNeedSolutionView solution={solution} />
    </>
  );
}
