import { useEffect } from "react"
import { blogFaqs } from "../data/blog"

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "WanderVista Travels",
    url: "https://www.wandervistatravels.com/",
    description:
      "WanderVista Travels offers handcrafted international tour and holiday packages to Bali, Dubai, Maldives, Paris, Singapore and Switzerland.",
    telephone: "+91-98765-43210",
    email: "hello@wandervistatravels.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "MG Road",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "5000",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wandervistatravels.com/" },
      { "@type": "ListItem", position: 2, name: "Destinations", item: "https://www.wandervistatravels.com/#destinations" },
      { "@type": "ListItem", position: 3, name: "Packages", item: "https://www.wandervistatravels.com/#packages" },
      { "@type": "ListItem", position: 4, name: "Blog", item: "https://www.wandervistatravels.com/#blog" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: blogFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
]

export default function SEOJsonLd() {
  useEffect(() => {
    const scripts = structuredData.map((data) => {
      const script = document.createElement("script")
      script.type = "application/ld+json"
      script.textContent = JSON.stringify(data)
      document.head.appendChild(script)
      return script
    })
    return () => scripts.forEach((s) => document.head.removeChild(s))
  }, [])

  return null
}
