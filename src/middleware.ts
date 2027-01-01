import { handleMcp } from "@/lib/agent/mcp";
import { handlePay } from "@/lib/delivery";

/**
 * Answers /mcp/ and /api/pay/ and nothing else: no page passes through here.
 * It is the only part of the site that needs Next's own server, which is what
 * the live host runs. On a plain file host (server.mjs) these addresses do not
 * exist, and the checkout page works without them.
 */
// Written out in full: Next 14 does not match "/api/pay/:action" with trailingSlash.
export const config = { matcher: ["/mcp", "/api/pay", "/api/pay/create", "/api/pay/capture"] };

export const middleware = (request: Request) =>
  new URL(request.url).pathname.startsWith("/api/pay") ? handlePay(request) : handleMcp(request);
