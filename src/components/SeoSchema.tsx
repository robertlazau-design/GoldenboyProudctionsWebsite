export function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    "name": "Golden Boy Productions LLC",
    "url": "https://goldenboyproductions.com",
    "founder": {
      "@type": "Person",
      "name": "Robert Phillip Lazau"
    },
    "description": "A premier multimedia intellectual property holding company focused on transmedia ecosystems and broadcast-ready pilot packages.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "IP Archive",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "CreativeWork",
            "name": "Project Alpha",
            "description": "A broadcast-ready pilot package exploring transmedia storytelling."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "CreativeWork",
            "name": "Project Beta",
            "description": "An immersive cinematic experience leveraging proprietary generative models."
          }
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
