import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { TEXT_PAGES } from "@/data/text-pages";

const PAGE = TEXT_PAGES.privacy;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage page={PAGE} />;
}
