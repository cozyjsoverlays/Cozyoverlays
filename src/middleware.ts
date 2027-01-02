import { handleMcp } from "@/lib/agent/mcp";
import { handlePay } from "@/lib/delivery";
import { handleFreePack } from "@/lib/free-pack";

/**
 * Answers /mcp/, /api/pay/ and /api/free/ and nothing else: no page passes
 * through here. It is the only part of the site that needs Next's own server,
 * which is what the live host runs. On a plain file host (server.mjs) these
 * addresses do not exist: the checkout page works without them, and the free
 * pack form asks people to write to the shop.
 */
// Written out in full: Next 14 does not match "/api/pay/:action" with trailingSlash.
export const config = {
  matcher: ["/mcp", "/api/free", "/api/pay", "/api/pay/create", "/api/pay/capture"],
};

export function middleware(request: Request) {
  const path = new URL(request.url).pathname;
  if (path.startsWith("/api/free")) return handleFreePack(request);
  return path.startsWith("/api/pay") ? handlePay(request) : handleMcp(request);
}
