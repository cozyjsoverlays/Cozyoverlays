import { notFound } from "next/navigation";
import { Moved } from "@/components/Moved";
import moved from "@/data/moved-tools.json";

/** Tools that are gone, and the page that answers the same question today. */
const MOVED = moved as Record<string, { to: string; name: string }>;

export function generateStaticParams() {
  return Object.keys(MOVED).map((old) => ({ old }));
}

export function generateMetadata({ params }: { params: { old: string } }) {
  const page = MOVED[params.old];
  return page
    ? { title: "This page has moved", alternates: { canonical: page.to } }
    : { title: "Page not found" };
}

export default function MovedToolPage({ params }: { params: { old: string } }) {
  const page = MOVED[params.old];
  if (!page) notFound();
  return <Moved to={page.to} name={page.name} />;
}
