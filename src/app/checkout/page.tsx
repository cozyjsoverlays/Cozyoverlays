import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { CheckoutClient } from "@/components/commerce/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Pay securely with PayPal for your cozy overlay packs.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-6 pt-36 md:pt-44">
          <AuroraBackground />
          <div className="container-page text-center">
            <h1 className="title-pop text-[clamp(2.2rem,6vw,3.4rem)] font-extrabold leading-tight text-heading">
              <span className="gradient-text">Checkout</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-body">
              Pay with PayPal. We email your packs to your PayPal address, usually within a few hours.
            </p>
          </div>
        </section>
        <section className="section-pad pt-4">
          <div className="container-page">
            <CheckoutClient />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
