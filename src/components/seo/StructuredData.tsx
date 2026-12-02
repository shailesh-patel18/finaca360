import { COPY } from "@/content/copy";
import { PRICING_CONTENT } from "@/content/pricing";
import { SITE_CONFIG } from "@/content/site";

export function StructuredData() {
  const freePlan = PRICING_CONTENT.plans.find((plan) => plan.id === "free");
  const plusPlan = PRICING_CONTENT.plans.find((plan) => plan.id === "plus");

  const offers = [
    {
      "@type": "Offer",
      name: freePlan?.name ?? "Free",
      price: String(freePlan?.amount ?? 0),
      priceCurrency: PRICING_CONTENT.currency.code,
      availability: "https://schema.org/PreOrder",
      url: `${SITE_CONFIG.url}/#pricing`,
    },
    ...(plusPlan
      ? [
          {
            "@type": "Offer",
            name: `${plusPlan.name} Monthly`,
            price: String(plusPlan.amount),
            priceCurrency: PRICING_CONTENT.currency.code,
            availability: "https://schema.org/PreOrder",
            url: `${SITE_CONFIG.url}/#pricing`,
          },
          ...(typeof plusPlan.yearlyAmount === "number"
            ? [
                {
                  "@type": "Offer",
                  name: `${plusPlan.name} Yearly`,
                  price: String(plusPlan.yearlyAmount),
                  priceCurrency: PRICING_CONTENT.currency.code,
                  availability: "https://schema.org/PreOrder",
                  url: `${SITE_CONFIG.url}/#pricing`,
                },
              ]
            : []),
        ]
      : []),
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: `${SITE_CONFIG.url}/icon.svg`,
      email: SITE_CONFIG.contactEmail,
      description: SITE_CONFIG.description,
      founder: {
        "@type": "Person",
        name: COPY.aboutSection.founderCard.name,
        image: `${SITE_CONFIG.url}${COPY.aboutSection.founderCard.avatarSrc}`,
        sameAs: COPY.aboutSection.founderCard.linkedinUrl,
      },
      sameAs: SITE_CONFIG.footer.socialLinks.map((social) => social.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      inLanguage: SITE_CONFIG.locale,
      description: SITE_CONFIG.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: SITE_CONFIG.name,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web, Android, iOS",
      url: SITE_CONFIG.url,
      description: SITE_CONFIG.description,
      offers,
    },
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`${schema["@type"]}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
