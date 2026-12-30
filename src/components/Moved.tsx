import Link from "next/link";

/**
 * What an old address shows. The server already sends visitors on (see
 * `redirects` in next.config.mjs), but only for the addresses listed there, and
 * a plain file host sends nobody anywhere. This page does it by itself, and
 * search engines read an immediate refresh as a permanent move.
 */
export function Moved({ to, name }: { to: string; name: string }) {
  return (
    <main className="container-page flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <h1 className="text-3xl text-heading">This page has moved</h1>
      <Link href={to} className="font-semibold text-pink underline underline-offset-4">
        {name}
      </Link>
    </main>
  );
}
