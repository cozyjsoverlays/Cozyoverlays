import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { TEXT_PAGES } from "@/data/text-pages";

const PAGE = TEXT_PAGES.terms;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage page={PAGE} />;
}
