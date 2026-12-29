import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { FeaturedShop } from "@/components/commerce/FeaturedShop";
import { Reviews } from "@/components/Reviews";
import { HowItWorks } from "@/components/HowItWorks";
import { Compatibility } from "@/components/Compatibility";
import { CustomCommission } from "@/components/CustomCommission";
import { About } from "@/components/About";
import { Tutorials } from "@/components/Tutorials";
import { BlogTeaser } from "@/components/BlogTeaser";
import { BestSellingRow } from "@/components/BestSellingRow";
import { BundleOffers } from "@/components/BundleOffers";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Marquee } from "@/components/ui/Marquee";
import { getAllProductsSync } from "@/lib/products";
import { FAQ as FAQ_DATA, SITE_SALE_PERCENT } from "@/data/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function HomePage() {
  // Real catalog art for the hero collage: the best-looking covers we have,
  // rather than stock decoration a visitor cannot click through to.
  const shots = getAllProductsSync()
    .filter((p) => p.image)
    .slice(0, 4)
    .map((p) => ({ src: p.image, alt: p.name, href: `/shop/${p.slug}/` }));

  return (
    <>
      <JsonLd data={faqLd} />
      <Nav />
      <main>
        <Hero shots={shots} />
        <Marquee
          items={["Own it", "Brand it", "Stream it", `Save ${SITE_SALE_PERCENT}% here`, "OBS ready"]}
          tone="blue"
        />
        <TrustBar />
        <BestSellingRow />
        <BundleOffers />
        <FeaturedShop />
        <Marquee
          items={["Animated screens", "Alerts", "Panels", "Emotes", "Badges", "Twitch · Kick · YouTube"]}
          tone="pink"
          reverse
        />
        <Reviews />
        <HowItWorks />
        <Compatibility />
        <Tutorials />
        <CustomCommission />
        <About />
        <BlogTeaser />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
