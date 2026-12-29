import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CozyOverlays handles your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      path="/privacy/"
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        {
          heading: "What we collect",
          body: [
            "To deliver your purchase we store your email address and order details (which packs you bought and when). Your cart is kept in your own browser's local storage.",
          ],
        },
        {
          heading: "Payments",
          body: [
            "Payments are handled entirely by PayPal. We receive a confirmation and your payer email, but never your card or bank details.",
          ],
        },
        {
          heading: "Visitor statistics",
          body: [
            "We use Google Analytics, which sets cookies, to count visits and to see which pages and packs people like. It also records which packs are added to a bundle or bought here, and for how much. We never send it your name or your email address.",
            "You can switch it off with your browser's cookie settings or with Google's opt-out add-on at tools.google.com/dlpage/gaoptout.",
          ],
        },
        {
          heading: "Email",
          body: [
            "We use your email solely to send your download links and order-related messages. We don't sell your data.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            `Want your order data removed after your download window closes? Email ${CONTACT_EMAIL} and we'll take care of it.`,
          ],
        },
      ]}
    />
  );
}
