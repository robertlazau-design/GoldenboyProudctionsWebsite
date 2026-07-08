export function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Robert Phillip Lazau",
    "url": "https://goldenboyproductions.com",
    "jobTitle": "Director, Producer, Consulting Architect",
    "worksFor": {
      "@type": "Organization",
      "name": "Golden Boy Productions LLC",
      "url": "https://goldenboyproductions.com",
      "description": "Engineering foundations for complex multimedia ecosystems, episodic content, and scalable media management."
    },
    "description": "Director, Producer, and Consulting Architect specializing in complex logistical coordination, team management, and foundational project execution for multimedia production ecosystems.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Portland",
      "addressRegion": "OR",
      "addressCountry": "US"
    },
    "knowsAbout": [
      "Production Management",
      "Episodic Content Development",
      "Technical Direction",
      "Creative Advisory",
      "IP Insulation & Legal Frameworks",
      "Crew Network Assembly"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
