import { SITE } from "@/data/site";
import { MCP_PATH, MCP_SERVER } from "@/lib/agent/tools";

export const dynamic = "force-static";

const endpoint = SITE.url + MCP_PATH;

/** Tells AI assistants where the MCP server is (draft standard SEP-2127). */
export function GET() {
  return Response.json(
    {
      $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
      ...MCP_SERVER,
      description: "Search the CozyOverlays packs and streaming guides, and read any page as text.",
      websiteUrl: SITE.url,
      remotes: [{ type: "streamable-http", url: endpoint }],
      // Not in that draft, but the older one (SEP-1649) asks for them.
      endpoint,
      capabilities: { tools: {} },
    },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  );
}
