import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { TEXT_PAGES } from "@/data/text-pages";

const PAGE = TEXT_PAGES["refund-policy"];

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return <LegalPage page={PAGE} />;
}
