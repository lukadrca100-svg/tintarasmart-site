import { NewHome } from "@/components/home/NewHome";
import { business } from "@/lib/constants";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: business.name,
  description:
    "Switchable smart privacy film (PDLC) installed on existing glass for homes and businesses in Chicago and the suburbs.",
  url: "https://tintarasmart.com",
  telephone: "+1-708-336-1710",
  email: business.email,
  areaServed: [
    "Chicago", "Skokie", "Evanston", "Wilmette", "Winnetka", "Glenview", "Northbrook", "Highland Park",
    "Lake Forest", "Deerfield", "Park Ridge", "Arlington Heights", "Oak Park", "Hinsdale", "Oak Brook",
    "Naperville", "Burr Ridge", "Orland Park", "Tinley Park", "Frankfort",
  ].map((name) => ({ "@type": "City", name })),
  openingHours: "Mo-Fr 08:00-18:00",
  sameAs: [business.social.instagram, business.social.tiktok, business.social.youtube],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <NewHome />
    </>
  );
}
