import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { CartClient } from "@/components/commerce/CartClient";

export const metadata: Metadata = {
  title: "Your Bundle",
  description: "Review the cozy overlay packs in your bundle before checkout.",
  alternates: { canonical: "/cart" },
  // A personal basket has nothing to rank for.
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-6 pt-36 md:pt-44">
          <AuroraBackground />
          <div className="container-page text-center">
            <h1 className="title-pop text-[clamp(2.2rem,6vw,3.4rem)] font-extrabold leading-tight text-heading">
              Your <span className="gradient-text">bundle</span>
            </h1>
          </div>
        </section>
        <section className="section-pad pt-4">
          <div className="container-page">
            <CartClient />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
