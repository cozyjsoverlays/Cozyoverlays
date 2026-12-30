import { SITE } from "@/data/site";
import { markdownFiles, pageMarkdown, pathOfFile } from "@/lib/agent/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownFiles().map((file) => ({ path: file.split("/") }));
}

export function GET(_: Request, { params }: { params: { path: string[] } }) {
  const path = pathOfFile(params.path.join("/"));
  return new Response(path ? pageMarkdown(path) : null, {
    status: path ? 200 : 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Search engines count the page itself, not its text version.
      ...(path ? { Link: `<${SITE.url}${path}>; rel="canonical"` } : {}),
      // Also sent at the page's own address, where no cache may keep it: the
      // next visitor there wants the page.
      "Cache-Control": "no-store",
      Vary: "Accept",
    },
  });
}
