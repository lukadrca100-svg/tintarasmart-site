import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://tintarasmart.com", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://tintarasmart.com/demo", lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: "https://tintarasmart.com/privacy-policy", lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
    { url: "https://tintarasmart.com/terms", lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
  ];
}
