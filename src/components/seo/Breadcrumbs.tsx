import Link from "next/link";
import { Home } from "lucide-react";
import { SITE } from "@/data/site";
import { clsx } from "@/lib/clsx";
import { JsonLd } from "@/components/seo/JsonLd";

export interface Crumb {
  name: string;
  /** Site path with both slashes: "/shop/". */
  path: string;
}

/**
 * The path to a page, for visitors and for Google. Both come from the same
 * list, because Google wants the markup to match what the page shows. "Home" is
 * added in front; the last entry is the page itself.
 */
export function Breadcrumbs({
  trail,
  center = false,
  className,
}: {
  trail: Crumb[];
  center?: boolean;
  className?: string;
}) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...trail];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE.url}${c.path}`,
    })),
  };

  return (
    <>
      <JsonLd data={data} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol
          className={clsx(
            "flex flex-wrap items-center gap-x-2.5 text-sm font-semibold text-body",
            center && "justify-center",
          )}
        >
          {all.map((c, i) => (
            <li key={c.path} className="flex min-w-0 max-w-full items-center gap-x-2.5">
              {i === all.length - 1 ? (
                <span aria-current="page" className="truncate py-1.5 text-heading">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link
                    href={c.path}
                    aria-label={i === 0 ? "Home" : undefined}
                    className="block py-1.5 transition-colors hover:text-burgundy"
                  >
                    {i === 0 ? <Home size={17} aria-hidden /> : c.name}
                  </Link>
                  <span aria-hidden className="text-muted">
                    /
                  </span>
                </>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
