import { handleMcp } from "@/lib/agent/mcp";

/**
 * Answers /mcp/ and nothing else: no page passes through here. It is the only
 * part of the site that needs Next's own server, which is what the live host
 * runs. On a plain file host (server.mjs) the address does not exist.
 */
export const config = { matcher: "/mcp" };

export const middleware = (request: Request) => handleMcp(request);
