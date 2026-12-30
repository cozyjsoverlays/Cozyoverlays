import { BLOG_POSTS } from "@/data/blog";
import { SITE } from "@/data/site";
import { packLine, pageMarkdown, postLine } from "@/lib/agent/markdown";
import { MCP_SERVER, TOOLS, type ToolName } from "@/lib/agent/tools";
import { getAllProductsSync } from "@/lib/products";
import { packNoun, packSubjects, packTags } from "@/lib/seo";

/**
 * A small MCP server (the way AI assistants call tools). It only reads what
 * the site already shows, keeps nothing and needs no sign-in: one JSON request
 * in, one JSON answer out.
 */

const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const MAX_RESULTS = 20;
const MAX_REQUEST = 20_000;

type Args = Record<string, unknown>;

/** "Cats, witchy" -> ["cat", "witchy"] */
const words = (text: unknown) =>
  String(text ?? "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));

/** True when every word starts a word of the text: "cat" is in "cats", not in "scatter". */
const has = (text: string, query: string[]) =>
  query.every((w) => new RegExp(`\\b${w}`, "i").test(text));

const results = (lines: string[], what: string) =>
  lines.length === 0
    ? `No ${what} found. Try fewer or simpler words.`
    : [
        `${lines.length} ${what} found${lines.length > MAX_RESULTS ? `, the first ${MAX_RESULTS} are listed` : ""}.`,
        ...lines.slice(0, MAX_RESULTS).map((l) => `- ${l}`),
      ].join("\n");

const RUN: Record<ToolName, (args: Args) => string> = {
  find_packs({ query, type, max_price }) {
    const wanted = words(query);
    const most = max_price === undefined ? Infinity : Number(max_price);
    if (Number.isNaN(most)) throw new Error("max_price must be a number");
    const found = getAllProductsSync().filter(
      (p) =>
        p.sitePriceCents <= most * 100 &&
        (type === undefined || packNoun(p.name) === type) &&
        has([p.name, ...packSubjects(p.name), ...packTags(p.name, p.category)].join(" "), wanted),
    );
    return results(found.map(packLine), "packs");
  },

  find_guides({ query }) {
    const wanted = words(query);
    if (!wanted.length) throw new Error("query is empty");
    const inTitle = BLOG_POSTS.filter((p) => has(p.title, wanted));
    const inText = BLOG_POSTS.filter(
      (p) => !inTitle.includes(p) && has([p.title, p.tag, p.answer, ...(p.keywords ?? [])].join(" "), wanted),
    );
    return results([...inTitle, ...inText].map(postLine), "guides");
  },

  read_page({ path }) {
    if (typeof path !== "string" || !path) throw new Error("path is missing");
    const url = new URL(path, SITE.url);
    if (url.origin !== SITE.url) throw new Error("Only cozyoverlays.com pages can be read");
    const text = pageMarkdown(url.pathname.replace(/\/*$/, "/"));
    if (!text) throw new Error(`There is no text version of ${url.pathname}. The list of pages is at ${SITE.url}/llms.txt`);
    return text;
  },
};

const rpc = (body: object, status = 200) =>
  new Response(JSON.stringify({ jsonrpc: "2.0", ...body }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const failure = (id: unknown, code: number, message: string, status = 200) =>
  rpc({ id: id ?? null, error: { code, message } }, status);

/** Requests from other websites are refused, as the MCP specification asks. */
function originAllowed(origin: string | null): boolean {
  if (!origin) return true; // not a browser
  if (!URL.canParse(origin)) return false;
  const { hostname } = new URL(origin);
  return ["localhost", "cozyoverlays.com", "www.cozyoverlays.com"].includes(hostname);
}

export async function handleMcp(request: Request): Promise<Response> {
  if (!originAllowed(request.headers.get("origin"))) {
    return failure(null, -32600, "Origin not allowed", 403);
  }
  if (request.method !== "POST") {
    return new Response("This is an MCP server. Send a POST request.", {
      status: 405,
      headers: { Allow: "POST" },
    });
  }

  const text = await request.text();
  if (text.length > MAX_REQUEST) return failure(null, -32600, "Request too large", 413);
  let message;
  try {
    message = JSON.parse(text);
  } catch {
    return failure(null, -32700, "Not valid JSON", 400);
  }

  const { id, method, params } = message ?? {};
  if (typeof method !== "string") return failure(id, -32600, "Not a valid request", 400);
  // A message without an id is a notification: nothing to answer.
  if (id === undefined) return new Response(null, { status: 202 });

  switch (method) {
    case "initialize": {
      const wanted = params?.protocolVersion;
      return rpc({
        id,
        result: {
          protocolVersion: PROTOCOL_VERSIONS.includes(wanted) ? wanted : PROTOCOL_VERSIONS[0],
          capabilities: { tools: {} },
          serverInfo: MCP_SERVER,
        },
      });
    }
    case "ping":
      return rpc({ id, result: {} });
    case "tools/list":
      return rpc({
        id,
        result: { tools: TOOLS.map((t) => ({ ...t, annotations: { readOnlyHint: true } })) },
      });
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params?.name);
      if (!tool) return failure(id, -32602, `Unknown tool: ${params?.name}`);
      try {
        return rpc({
          id,
          result: { content: [{ type: "text", text: RUN[tool.name](params.arguments ?? {}) }] },
        });
      } catch (error) {
        const text = error instanceof Error ? error.message : "The tool failed";
        return rpc({ id, result: { content: [{ type: "text", text }], isError: true } });
      }
    }
    default:
      return failure(id, -32601, `Unknown method: ${method}`);
  }
}
