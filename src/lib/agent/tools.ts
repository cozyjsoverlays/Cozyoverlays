import { SITE } from "@/data/site";

/**
 * What the site offers to AI assistants. This file is also loaded in the
 * browser (webmcp.ts), so it holds no catalog data: the tools run in mcp.ts.
 */

export const MCP_PATH = "/mcp/";

export const MCP_SERVER = {
  name: "com.cozyoverlays/shop",
  title: SITE.name,
  version: "1.0.0",
};

export const TOOLS = [
  {
    name: "find_packs",
    title: "Find overlay packs",
    description:
      "Searches the CozyOverlays catalog of animated stream overlay packs, emotes, badges and panels. Returns names, prices in US dollars and page addresses.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Animal, theme or style, for example: cat, sakura, witchy, neon",
        },
        type: {
          type: "string",
          enum: ["overlay", "emotes", "badges", "panels"],
          description: "Only this kind of product",
        },
        max_price: { type: "number", description: "Highest price in US dollars" },
      },
    },
  },
  {
    name: "find_guides",
    title: "Find streaming guides",
    description:
      "Searches the CozyOverlays blog: guides about OBS, overlays, emotes, alerts and growing a small channel. Returns titles and page addresses.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Topic, for example: obs lag, emote size, tiktok" },
      },
      required: ["query"],
    },
  },
  {
    name: "read_page",
    title: "Read a page",
    description:
      "Returns one cozyoverlays.com page as Markdown: a pack with its contents and price, a collection, a guide, the refund policy, or the about and contact pages.",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Address or path of the page, for example /refund-policy/",
        },
      },
      required: ["path"],
    },
  },
] as const;

export type ToolName = (typeof TOOLS)[number]["name"];
