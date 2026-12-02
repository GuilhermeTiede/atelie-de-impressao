import { faqs } from "@/lib/faqs";
import { CONTACT, PARENT_BRAND, SITE_NAME, SITE_URL } from "@/lib/site";

// JSON-LD: é o que o Google (rich results) e os buscadores de IA leem para
// entender quem é a empresa, o que faz, onde atende e as respostas do FAQ.
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${PARENT_BRAND.url}/#organization`,
      name: PARENT_BRAND.name,
      alternateName: PARENT_BRAND.alternateName,
      url: PARENT_BRAND.url,
      email: CONTACT.email,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: `${SITE_NAME} | ${PARENT_BRAND.name} art print`,
      description:
        "Ateliê de impressão de grande formato da aSuperficie para quem quer imprimir a própria arte, foto ou estampa, do cliente final a arquitetos, designers e artistas: papel de parede sob medida, murais, canvas, gravuras, posters e adesivos, com consultoria técnica de arquivo, cor e material.",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/bloco-inicial.webp`,
      logo: `${SITE_URL}/icons/icon-artprint.png`,
      telephone: CONTACT.telephone,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: CONTACT.locality,
        addressRegion: CONTACT.region,
        addressCountry: CONTACT.country,
      },
      areaServed: [
        { "@type": "State", name: "Rio de Janeiro" },
        { "@type": "Country", name: "Brasil" },
      ],
      parentOrganization: { "@id": `${PARENT_BRAND.url}/#organization` },
      sameAs: [CONTACT.instagram],
      knowsAbout: [
        "impressão de grande formato",
        "papel de parede personalizado",
        "papel de parede sob medida",
        "mural panorâmico",
        "impressão em canvas",
        "gravuras e posters",
        "adesivo de parede",
        "revestimento adesivo para móveis e vitrines",
        "prova de cor e tratamento de arquivo para impressão",
      ],
      audience: {
        "@type": "Audience",
        audienceType:
          "Clientes finais que querem imprimir a própria estampa, arquitetos, designers de interiores, artistas e criadores",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.telephone,
        availableLanguage: "Portuguese",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
