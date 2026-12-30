"use client";

import { useEffect } from "react";

/**
 * Loads the WebMCP tools (lib/agent/webmcp.ts), only in a browser that has the
 * API. Everyone else downloads nothing.
 */
export function AgentTools() {
  useEffect(() => {
    if ("toolManager" in window || "modelContext" in document || "modelContext" in navigator) {
      import("@/lib/agent/webmcp").then((m) => m.registerTools());
    }
  }, []);
  return null;
}
